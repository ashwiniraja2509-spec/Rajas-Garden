# Rajas Garden website — Replit starter

A responsive botanical storefront for Rajas Garden, Cuddalore. The package keeps the supplied catalogue, visual identity, cart, product detail modal, WhatsApp order flow and existing customer/admin UI. It adds an editorial About, plant-care and Contact area, mobile navigation, accessibility focus styles, SEO starter files and a custom daisy logo.

## Run locally / Replit

- Runtime: Node.js 20+
- Install: no third-party npm packages are required.
- Run command: `node server.js`
- Replit web server port: `process.env.PORT` (defaults to 3000)
- Deployment: Replit → Deployments → Autoscale (or the current Node.js web deployment option) → set run command to `node server.js`.

## Files

- `index.html`, `style.css`, `site-enhancements.css`: storefront UI
- `app.js`, `products.js`: supplied catalogue and existing browser-side features
- `server.js`: static server and catalogue JSON endpoint
- `logo.webp`: supplied daisy logo
- `robots.txt`, `sitemap.xml`, `privacy.html`, `terms.html`: SEO/legal starters

## Admin portal and inventory

- Click **Admin Portal**. On the first visit, enter a username and create a password of at least 8 characters. This creates the first admin account on the server.
- On later visits, use the same username and password to sign in. There is no demo login or hard-coded default password.
- After sign-in, open **Inventory & Prices** to filter Live Plants, Herbal Soaps and Hair Oil; update a selling price; enter and save the available stock quantity; mark stock availability; edit product details; or remove a product.
- Use **Add New Product** to add a plant, soap or hair oil, including its opening stock quantity and price. Hair oil supports separate 250 ml and 500 ml prices.
- Catalogue changes are saved to `catalog-data.json` on the server. The server requires an authenticated admin session for catalogue updates. Passwords are stored as salted scrypt hashes in `.admin-auth.json`; that file is excluded by `.gitignore`.
- Admin sessions use an HttpOnly, SameSite cookie and expire after 8 hours. Login attempts are rate-limited.

**Important:** This is a small single-server starter. For a busy production shop, move catalogue, orders and admin accounts to a managed database; add backups, password reset, multi-admin roles and a persistent session store. Customer login and customer order storage in the supplied front end are still demo/local-storage features and should be upgraded before taking public online payments.

## Domain connection

1. Purchase or use a domain with your registrar.
2. In Replit Deployment settings, open **Domains** and add the exact domain (for example `www.yourdomain.com`).
3. Copy the DNS records Replit provides into your registrar’s DNS manager. Do not guess the record values; use the values shown by Replit.
4. Set the preferred root or `www` domain and add the other as a redirect if Replit offers it.
5. Wait for DNS verification and TLS certificate provisioning.
6. Replace `https://yourdomain.com` in `index.html` canonical metadata, `sitemap.xml` and `robots.txt` with the verified domain.

## QA still required

Test at 360px, 768px and 1280px in a real browser; verify menu, catalogue filtering, product modal, cart, WhatsApp checkout and admin functions. Run Lighthouse on the deployed URL. Lighthouse scores are not guaranteed by this starter. Check browser console and network requests, optimize/replace any third-party product photos, and configure real form delivery before launch.
