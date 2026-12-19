// Rajas Garden secure starter server (Node.js built-ins only)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
const CATALOG_FILE = path.join(__dirname, 'catalog-data.json');
const AUTH_FILE = path.join(__dirname, '.admin-auth.json');
const MAX_BODY_BYTES = 20 * 1024 * 1024;
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const sessions = new Map();
const loginAttempts = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml'
};
function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders });
  res.end(JSON.stringify(payload));
}
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_BYTES) { reject(new Error('Payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}
function loadAdmin() {
  try { return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8')); }
  catch { return null; }
}
function saveAdmin(username, password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  fs.writeFileSync(AUTH_FILE, JSON.stringify({ username, salt, hash, createdAt: new Date().toISOString() }, null, 2), { mode: 0o600 });
}
function verifyAdmin(username, password) {
  const saved = loadAdmin();
  if (!saved || username.toLowerCase() !== saved.username.toLowerCase()) return false;
  const actual = crypto.scryptSync(password, saved.salt, 64);
  const expected = Buffer.from(saved.hash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}
function getSession(req) {
  const cookie = req.headers.cookie || '';
  const match = cookie.match(/(?:^|;\s*)rg_admin_session=([a-f0-9]+)/);
  if (!match) return null;
  const session = sessions.get(match[1]);
  if (!session || session.expiresAt < Date.now()) { sessions.delete(match[1]); return null; }
  session.expiresAt = Date.now() + SESSION_TTL_MS;
  return match[1];
}
function requireAdmin(req, res) {
  if (getSession(req)) return true;
  sendJson(res, 401, { ok: false, error: 'Please sign in to the admin portal again.' });
  return false;
}
function allowLoginAttempt(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip) || { count: 0, resetAt: now + 15 * 60 * 1000 };
  if (entry.resetAt < now) { entry.count = 0; entry.resetAt = now + 15 * 60 * 1000; }
  entry.count += 1;
  loginAttempts.set(ip, entry);
  return entry.count <= 10;
}
async function handleAdminApi(req, res, pathname) {
  if (pathname === '/api/admin/status' && req.method === 'GET') {
    return sendJson(res, 200, { configured: !!loadAdmin(), authenticated: !!getSession(req) });
  }
  if (pathname === '/api/admin/login' && req.method === 'POST') {
    const ip = req.socket.remoteAddress || 'unknown';
    if (!allowLoginAttempt(ip)) return sendJson(res, 429, { ok: false, error: 'Too many attempts. Please wait 15 minutes and try again.' });
    let data;
    try { data = await readJson(req); } catch (e) { return sendJson(res, 400, { ok: false, error: e.message }); }
    const username = String(data.username || '').trim();
    const password = String(data.password || '');
    if (!/^[a-zA-Z0-9@._-]{3,80}$/.test(username) || password.length < 8 || password.length > 200) {
      return sendJson(res, 400, { ok: false, error: 'Username must be 3–80 characters and password at least 8 characters.' });
    }
    let created = false;
    if (!loadAdmin()) {
      saveAdmin(username, password);
      created = true;
    } else if (!verifyAdmin(username, password)) {
      return sendJson(res, 401, { ok: false, error: 'Incorrect admin username or password.' });
    }
    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, { username, expiresAt: Date.now() + SESSION_TTL_MS });
    return sendJson(res, 200, { ok: true, created }, { 'Set-Cookie': `rg_admin_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}` });
  }
  if (pathname === '/api/admin/logout' && req.method === 'POST') {
    const token = getSession(req);
    if (token) sessions.delete(token);
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': 'rg_admin_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0' });
  }
  return sendJson(res, 404, { ok: false, error: 'Not found' });
}
async function handleCatalogApi(req, res) {
  if (req.method === 'GET') {
    try {
      const parsed = JSON.parse(fs.readFileSync(CATALOG_FILE, 'utf8'));
      return sendJson(res, 200, { products: Array.isArray(parsed.products) ? parsed.products : null });
    } catch { return sendJson(res, 200, { products: null }); }
  }
  if (req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    let parsed;
    try { parsed = await readJson(req); } catch (e) { return sendJson(res, 400, { ok: false, error: e.message }); }
    if (!Array.isArray(parsed.products)) return sendJson(res, 400, { ok: false, error: 'Expected products array' });
    const products = parsed.products.map(p => ({ ...p, stockQty: Math.max(0, Math.floor(Number(p.stockQty || 0))), inStock: p.stockQty !== undefined ? Number(p.stockQty) > 0 : !!p.inStock }));
    try {
      fs.writeFileSync(CATALOG_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), products }, null, 2));
      return sendJson(res, 200, { ok: true, count: products.length });
    } catch { return sendJson(res, 500, { ok: false, error: 'Failed to save inventory.' }); }
  }
  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname); }
  catch { return sendJson(res, 400, { error: 'Bad request' }); }
  if (pathname.startsWith('/api/admin/')) return handleAdminApi(req, res, pathname);
  if (pathname === '/api/catalog') return handleCatalogApi(req, res);
  if (pathname === '/') pathname = '/index.html';
  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) return sendJson(res, 403, { error: 'Forbidden' });
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end('<h1>404 - Page Not Found</h1><a href="/">Back to Rajas Garden</a>'); }
    res.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(filePath).pipe(res);
  });
});
server.listen(PORT, '0.0.0.0', () => console.log(`Rajas Garden running on port ${PORT}`));
