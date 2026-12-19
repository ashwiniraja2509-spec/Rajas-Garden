// Rajas Garden - Main Application Logic
// PLNTS.com Green Theme (100% English)
// Features: Full Shop, Cart Drawer, User Dashboard, and Admin Dashboard

// Initial sample orders for realistic dashboard activity
const INITIAL_ORDERS = [
  {
    orderId: "RG-8421",
    name: "Priya Sundaram",
    phone: "9840123456",
    address: "No. 15, Park Avenue, RS Puram, Coimbatore",
    pincode: "641002",
    notes: "Leave with security if not available",
    payMethod: "upi",
    status: "Delivered",
    date: "18 Oct 2026, 11:30 AM",
    items: [
      {
        cartKey: "plant-1",
        productId: "plant-1",
        nameEn: "Holy Basil (Krishna Tulsi)",
        category: "plants",
        variant: null,
        price: 120,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
      },
      {
        cartKey: "oil-1_500 ml",
        productId: "oil-1",
        nameEn: "Pure Vaagai Wood-Pressed Coconut Oil",
        category: "oils",
        variant: "500 ml",
        price: 300,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      }
    ],
    subtotal: 540,
    deliveryFee: 0,
    grandTotal: 540
  },
  {
    orderId: "RG-7932",
    name: "Karthik Raja",
    phone: "9789123456",
    address: "Plot 42, Anna Nagar 2nd Street, Chennai",
    pincode: "600040",
    notes: "Please call before arriving",
    payMethod: "whatsapp",
    status: "Shipped",
    date: "19 Oct 2026, 09:15 AM",
    items: [
      {
        cartKey: "soap-1",
        productId: "soap-1",
        nameEn: "Neem & Tulsi Herbal Purifying Bar (100g)",
        category: "soaps",
        variant: null,
        price: 85,
        quantity: 3,
        image: "https://images.unsplash.com/photo-1607006314187-5730248c8230?auto=format&fit=crop&w=800&q=80"
      },
      {
        cartKey: "soap-2",
        productId: "soap-2",
        nameEn: "Wild Turmeric & Mysore Sandalwood Soap (100g)",
        category: "soaps",
        variant: null,
        price: 95,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=800&q=80"
      }
    ],
    subtotal: 445,
    deliveryFee: 50,
    grandTotal: 495
  },
  {
    orderId: "RG-6104",
    name: "Ananya Sharma",
    phone: "9940567890",
    address: "B-204, Green Meadows, Trichy Road, Madurai",
    pincode: "625020",
    notes: "Fragile live plants packing",
    payMethod: "cod",
    status: "Packing",
    date: "19 Oct 2026, 02:45 PM",
    items: [
      {
        cartKey: "plant-2",
        productId: "plant-2",
        nameEn: "Madurai Fragrant Jasmine (Gundumalli)",
        category: "plants",
        variant: null,
        price: 199,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80"
      },
      {
        cartKey: "plant-5",
        productId: "plant-5",
        nameEn: "Golden Money Plant (Pothos)",
        category: "plants",
        variant: null,
        price: 180,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80"
      }
    ],
    subtotal: 559,
    deliveryFee: 0,
    grandTotal: 559
  }
];

// Application State
let appState = {
  products: [...PRODUCTS],
  cart: [],
  orders: [],
  wishlist: ["plant-1", "oil-1"],
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'featured',
  selectedVariants: {}, // productId -> variant index
  productQuantities: {}, // productId -> current quantity
  currentView: 'shop', // 'shop' | 'auth' | 'user' | 'admin'
  userActiveTab: 'orders', // 'orders' | 'wishlist' | 'profile' | 'care'
  adminActiveTab: 'overview', // 'overview' | 'orders' | 'inventory' | 'add' | 'settings'
  isAdminAuthenticated: false,
  adminAddMode: 'single', // 'single' | 'bulk'
  sessionAddedIds: [],
  bulkRowsCount: 3,
  pendingNewImageUrl: '',
  pendingEditImageUrl: '',
  adminInventoryCategory: 'all',
  adminInventorySearch: '',
  userProfile: {
    loggedIn: false,
    name: "Ashwini Kumar",
    phone: "9445520133",
    email: "ashwini.kumar@example.com",
    address: "No. 9A, North Venugopalapuram, Manjakuppam, Cuddalore",
    pincode: "607001"
  }
};

// Default category images & quick photo presets for Admin product creation
const CATEGORY_DEFAULT_IMAGES = {
  plants: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
  soaps: "https://images.unsplash.com/photo-1607006314187-5730248c8230?auto=format&fit=crop&w=800&q=80",
  oils: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
};

const QUICK_IMAGE_PRESETS = [
  { label: "Leafy Plant", url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" },
  { label: "Flowering Plant", url: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80" },
  { label: "Herbal Soap", url: "https://images.unsplash.com/photo-1607006314187-5730248c8230?auto=format&fit=crop&w=800&q=80" },
  { label: "Hair Oil", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
  { label: "Rajas Logo", url: "logo.png" }
];

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadStoreSettings();
  loadProductsFromStorage();
  loadCartFromStorage();
  loadOrdersFromStorage();
  loadWishlistFromStorage();
  loadUserProfile();
  initializeProductVariants();
  updateCategoryCounts();
  renderProducts();
  updateCartUI();
  updateAuthNavbar();
  setupEventListeners();
  lucide.createIcons();
  syncCatalogFromServer();
  checkAdminSession();
});

// Initialize default variant and quantity for each product
function initializeProductVariants() {
  appState.products.forEach(p => {
    if (p.variants && p.variants.length > 0 && appState.selectedVariants[p.id] === undefined) {
      const defaultIdx = p.selectedVariantIndex !== undefined ? p.selectedVariantIndex : 0;
      appState.selectedVariants[p.id] = defaultIdx;
    }
    if (!appState.productQuantities[p.id]) {
      appState.productQuantities[p.id] = 1;
    }
  });
}

// Keep category filter badges and hero counts always up to date
function updateCategoryCounts() {
  const total = appState.products.length;
  const plantsCount = appState.products.filter(p => p.category === 'plants').length;
  const soapsCount = appState.products.filter(p => p.category === 'soaps').length;
  const oilsCount = appState.products.filter(p => p.category === 'oils').length;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText('tabCountAll', total);
  setText('tabCountPlants', plantsCount);
  setText('tabCountSoaps', soapsCount);
  setText('tabCountOils', oilsCount);

  setText('heroPlantsCount', `${plantsCount} ${plantsCount === 1 ? 'Variety' : 'Varieties'}`);
  setText('heroSoapsCount', `${soapsCount} ${soapsCount === 1 ? 'Variety' : 'Varieties'}`);
  setText('heroOilsCount', `${oilsCount} Oils • 250ml & 500ml`);
}

// ==========================================
// VIEW SWITCHING (SHOP, USER DASHBOARD, ADMIN DASHBOARD, AUTH)
// ==========================================
function switchView(viewName) {
  appState.currentView = viewName;

  const shopView = document.getElementById('shopView');
  const userDashView = document.getElementById('userDashboardView');
  const adminDashView = document.getElementById('adminDashboardView');
  const authView = document.getElementById('authView');

  // Reset display
  if (shopView) shopView.classList.add('hidden');
  if (userDashView) userDashView.classList.add('hidden');
  if (adminDashView) adminDashView.classList.add('hidden');
  if (authView) authView.classList.add('hidden');

  // Update Nav links
  document.querySelectorAll('.nav-view-btn').forEach(btn => {
    if (btn.dataset.view === viewName) {
      btn.classList.add('bg-[#eaf2eb]', 'text-[#1b3826]');
    } else {
      btn.classList.remove('bg-[#eaf2eb]', 'text-[#1b3826]');
    }
  });

  if (viewName === 'shop') {
    if (shopView) shopView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (viewName === 'auth') {
    if (authView) authView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (viewName === 'user') {
    if (!appState.userProfile || !appState.userProfile.loggedIn) {
      openAuthPage('customer');
      return;
    }
    if (userDashView) userDashView.classList.remove('hidden');
    renderUserDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (viewName === 'admin') {
    if (!appState.isAdminAuthenticated) {
      openAuthPage('admin');
      return;
    }
    if (adminDashView) adminDashView.classList.remove('hidden');
    renderAdminDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  lucide.createIcons();
}

// ==========================================
// AUTHENTICATION & LOGIN (CUSTOMER & ADMIN)
// ==========================================
function openAuthPage(role = 'customer') {
  if (role === 'customer' && appState.userProfile && appState.userProfile.loggedIn) {
    switchView('user');
    return;
  }
  if (role === 'admin' && appState.isAdminAuthenticated) {
    switchView('admin');
    return;
  }
  switchView('auth');
  toggleAuthRole(role);
}

function toggleAuthRole(role) {
  const customerBtn = document.getElementById('authRoleCustomerBtn');
  const adminBtn = document.getElementById('authRoleAdminBtn');
  const customerBox = document.getElementById('customerAuthBox');
  const adminBox = document.getElementById('adminAuthBox');

  if (role === 'customer') {
    if (customerBtn) {
      customerBtn.className = "flex-1 py-2 rounded-xl text-center transition bg-[#1b3826] text-white shadow-sm";
    }
    if (adminBtn) {
      adminBtn.className = "flex-1 py-2 rounded-xl text-center transition text-[#5e6f64] hover:text-[#1b3826]";
    }
    if (customerBox) customerBox.classList.remove('hidden');
    if (adminBox) adminBox.classList.add('hidden');
  } else {
    if (adminBtn) {
      adminBtn.className = "flex-1 py-2 rounded-xl text-center transition bg-[#1b3826] text-white shadow-sm";
    }
    if (customerBtn) {
      customerBtn.className = "flex-1 py-2 rounded-xl text-center transition text-[#5e6f64] hover:text-[#1b3826]";
    }
    if (adminBox) adminBox.classList.remove('hidden');
    if (customerBox) customerBox.classList.add('hidden');
  }
  lucide.createIcons();
}

function toggleCustomerForm(type) {
  const loginTab = document.getElementById('custTabLogin');
  const registerTab = document.getElementById('custTabRegister');
  const loginForm = document.getElementById('customerLoginForm');
  const registerForm = document.getElementById('customerRegisterForm');

  if (type === 'login') {
    if (loginTab) loginTab.className = "text-[#1b3826] border-b-2 border-[#1b3826] pb-1.5 font-bold";
    if (registerTab) registerTab.className = "text-[#5e6f64] hover:text-[#1b3826] pb-1.5 font-bold";
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
  } else {
    if (registerTab) registerTab.className = "text-[#1b3826] border-b-2 border-[#1b3826] pb-1.5 font-bold";
    if (loginTab) loginTab.className = "text-[#5e6f64] hover:text-[#1b3826] pb-1.5 font-bold";
    if (registerForm) registerForm.classList.remove('hidden');
    if (loginForm) loginForm.classList.add('hidden');
  }
}

function handleCustomerLogin(event) {
  if (event) event.preventDefault();
  const ident = document.getElementById('loginCustIdentifier')?.value.trim();
  const pass = document.getElementById('loginCustPassword')?.value.trim();

  if (!ident || !pass) {
    alert("Please enter your mobile number/email and password.");
    return;
  }

  appState.userProfile.loggedIn = true;
  if (ident.includes('@')) {
    appState.userProfile.email = ident;
  } else if (/^\d+$/.test(ident)) {
    appState.userProfile.phone = ident;
  }
  saveUserProfile();
  updateAuthNavbar();
  showToast(`Welcome back, ${appState.userProfile.name}!`);
  switchView('user');
}

function demoCustomerLogin() {
  appState.userProfile.loggedIn = true;
  saveUserProfile();
  updateAuthNavbar();
  showToast("Customer demo sign-in successful!");
  switchView('user');
}

function handleCustomerRegister(event) {
  if (event) event.preventDefault();
  const name = document.getElementById('regName')?.value.trim();
  const phone = document.getElementById('regPhone')?.value.trim();
  const email = document.getElementById('regEmail')?.value.trim();
  const address = document.getElementById('regAddress')?.value.trim();
  const pincode = document.getElementById('regPincode')?.value.trim();

  if (!name || !phone) {
    alert("Please fill in your name and phone number.");
    return;
  }

  appState.userProfile = {
    ...appState.userProfile,
    loggedIn: true,
    name: name,
    phone: phone,
    email: email || appState.userProfile.email || "customer@example.com",
    address: address || appState.userProfile.address || "",
    pincode: pincode || appState.userProfile.pincode || "607001"
  };
  saveUserProfile();
  updateAuthNavbar();
  showToast(`Welcome to Rajas Garden, ${name}! Your account has been created.`);
  switchView('user');
}

function userLogout() {
  appState.userProfile.loggedIn = false;
  saveUserProfile();
  updateAuthNavbar();
  showToast("Signed out of customer account.");
  switchView('shop');
}

function updateAuthNavbar() {
  const navAuthLabel = document.getElementById('navAuthLabel');
  if (navAuthLabel) {
    if (appState.userProfile && appState.userProfile.loggedIn) {
      navAuthLabel.textContent = appState.userProfile.name ? appState.userProfile.name.split(' ')[0] : 'My Account';
    } else {
      navAuthLabel.textContent = 'Login';
    }
  }
}

// ==========================================
// ADMIN AUTHENTICATION
// ==========================================
function openAdminLoginModal() {
  const modal = document.getElementById('adminLoginModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeAdminLoginModal() {
  const modal = document.getElementById('adminLoginModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

async function handleAdminLogin(event) {
  if (event) event.preventDefault();
  const username = document.getElementById('adminUsernameInput')?.value.trim();
  const password = document.getElementById('adminPinInput')?.value || '';
  if (!username || password.length < 8) {
    alert('Enter your admin username and a password with at least 8 characters.');
    return;
  }
  const button = document.querySelector('#adminAuthBox button[type="submit"]');
  if (button) { button.disabled = true; button.textContent = 'Checking securely…'; }
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'Login failed');
    appState.isAdminAuthenticated = true;
    closeAdminLoginModal();
    showToast(result.created ? 'Admin account created. Welcome!' : 'Admin login successful.');
    switchView('admin');
    syncCatalogFromServer();
  } catch (error) {
    alert(error.message || 'Unable to sign in. Please try again.');
  } finally {
    if (button) { button.disabled = false; button.textContent = 'Sign In / Create Admin Account'; }
  }
}

async function checkAdminSession() {
  try {
    const response = await fetch('/api/admin/status', { credentials: 'same-origin' });
    const result = await response.json();
    const button = document.querySelector('#adminAuthBox button[type="submit"]');
    const note = document.getElementById('adminLoginHelp');
    if (result.configured) {
      if (button) button.textContent = 'Sign In to Admin Portal';
      if (note) note.textContent = 'Enter your saved admin username and password.';
    } else {
      if (button) button.textContent = 'Create Admin Account';
      if (note) note.textContent = 'First visit: create your admin username and password. Use a strong password and keep it private.';
    }
    if (result.authenticated) {
      appState.isAdminAuthenticated = true;
      if (appState.currentView === 'admin') renderAdminDashboard();
    }
  } catch (e) { console.warn('Admin status check unavailable:', e); }
}

function adminLogout() {
  fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
  appState.isAdminAuthenticated = false;
  showToast("Logged out of Admin Portal");
  switchView('shop');
}

// ==========================================
// USER DASHBOARD LOGIC
// ==========================================
function setUserTab(tabName) {
  appState.userActiveTab = tabName;

  document.querySelectorAll('.user-tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.className = "user-tab-btn active px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 bg-[#1b3826] text-white shadow-sm";
    } else {
      btn.className = "user-tab-btn px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 bg-white text-[#5e6f64] hover:bg-[#f3f7f3] border border-[#e3ebe4]";
    }
  });

  const contentContainer = document.getElementById('userDashboardContent');
  if (!contentContainer) return;

  if (tabName === 'orders') {
    renderUserOrders(contentContainer);
  } else if (tabName === 'wishlist') {
    renderUserWishlist(contentContainer);
  } else if (tabName === 'profile') {
    renderUserProfileTab(contentContainer);
  } else if (tabName === 'care') {
    renderUserCareGuides(contentContainer);
  }

  lucide.createIcons();
}

function renderUserDashboard() {
  // Update user badge in header
  const nameEl = document.getElementById('userDashGreetingName');
  if (nameEl) nameEl.textContent = appState.userProfile.name;
  setUserTab(appState.userActiveTab);
}

function renderUserOrders(container) {
  if (appState.orders.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl p-10 text-center border border-[#e3ebe4]">
        <div class="w-16 h-16 bg-[#eaf2eb] text-[#1b3826] rounded-full flex items-center justify-center mx-auto mb-3">
          <i data-lucide="package-open" class="w-8 h-8"></i>
        </div>
        <h4 class="font-bold text-base text-[#1b3826]">No Orders Placed Yet</h4>
        <p class="text-xs text-[#5e6f64] mt-1 max-w-sm mx-auto">Explore our live plants, herbal soaps, and herbal hair oils to place your first order!</p>
        <button onclick="switchView('shop')" class="mt-4 btn-plnts-primary px-5 py-2.5 text-xs">Start Shopping</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Your Order History (${appState.orders.length})</h3>
        <span class="text-xs text-[#5e6f64]">Real-time tracking enabled</span>
      </div>

      <div class="space-y-4">
        ${appState.orders.map(order => {
          let statusClass = "status-placed";
          if (order.status === "Packing") statusClass = "status-packing";
          else if (order.status === "Shipped") statusClass = "status-shipped";
          else if (order.status === "Delivered") statusClass = "status-delivered";
          else if (order.status === "Cancelled") statusClass = "status-cancelled";

          return `
            <div class="bg-white rounded-3xl p-5 border border-[#e3ebe4] shadow-sm hover:shadow-md transition">
              
              <!-- Order Header -->
              <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f0f4f0]">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-black text-sm text-[#1b3826] font-mono">ORDER #${order.orderId}</span>
                    <span class="status-pill ${statusClass}">
                      <i data-lucide="clock" class="w-3 h-3"></i> ${order.status}
                    </span>
                  </div>
                  <span class="text-[11px] text-[#5e6f64] mt-0.5 block">Placed on: ${order.date}</span>
                </div>

                <div class="flex items-center gap-2">
                  <span class="text-xs text-[#5e6f64]">Total:</span>
                  <span class="font-black text-base text-[#1b3826]">₹${order.grandTotal}</span>
                </div>
              </div>

              <!-- Tracking Stepper -->
              <div class="py-4 border-b border-[#f0f4f0]">
                <div class="flex items-center justify-between text-[11px] font-bold text-[#5e6f64] mb-2 px-1">
                  <span class="${['Order Placed', 'Packing', 'Shipped', 'Delivered'].includes(order.status) ? 'text-[#1b3826] font-black' : ''}">1. Placed</span>
                  <span class="${['Packing', 'Shipped', 'Delivered'].includes(order.status) ? 'text-[#1b3826] font-black' : ''}">2. Packing</span>
                  <span class="${['Shipped', 'Delivered'].includes(order.status) ? 'text-[#1b3826] font-black' : ''}">3. Shipped</span>
                  <span class="${order.status === 'Delivered' ? 'text-[#1b3826] font-black' : ''}">4. Delivered</span>
                </div>
                <div class="w-full bg-[#e3ebe4] h-2 rounded-full overflow-hidden">
                  <div class="bg-[#1b3826] h-2 rounded-full transition-all duration-500" style="width: ${
                    order.status === 'Order Placed' ? '25%' :
                    order.status === 'Packing' ? '50%' :
                    order.status === 'Shipped' ? '75%' :
                    order.status === 'Delivered' ? '100%' : '10%'
                  }"></div>
                </div>
              </div>

              <!-- Order Items List -->
              <div class="py-3.5 space-y-3">
                ${order.items.map(item => `
                  <div class="flex items-center justify-between gap-3 text-xs">
                    <div class="flex items-center gap-3">
                      <div class="w-12 h-12 rounded-xl overflow-hidden bg-[#f5f2eb] border border-[#e3ebe4] flex-shrink-0">
                        <img src="${item.image}" alt="${item.nameEn}" class="w-full h-full object-cover">
                      </div>
                      <div>
                        <span class="font-bold text-[#1b3826] block">${item.nameEn}</span>
                        <div class="flex items-center gap-1.5 text-[11px] text-[#5e6f64]">
                          <span>${item.quantity} qty</span>
                          ${item.variant ? `<span class="bg-[#fef5e7] text-[#926017] px-1.5 rounded">${item.variant}</span>` : ''}
                        </div>
                      </div>
                    </div>
                    <span class="font-bold text-[#1b3826]">₹${item.price * item.quantity}</span>
                  </div>
                `).join('')}
              </div>

              <!-- Order Footer & Action Buttons -->
              <div class="pt-3 border-t border-[#f0f4f0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="text-[11px] text-[#5e6f64]">
                  <span>Delivery to: <b>${order.address}</b></span>
                </div>

                <div class="flex items-center gap-2">
                  <button 
                    onclick='reorderItems(${JSON.stringify(order.items)})' 
                    class="btn-plnts-secondary px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <i data-lucide="rotate-cw" class="w-3 h-3"></i>
                    <span>Re-Order</span>
                  </button>

                  <button 
                    onclick='showOrderSuccess(${JSON.stringify(order)})' 
                    class="btn-plnts-primary px-3 py-1.5 text-xs inline-flex items-center gap-1"
                  >
                    <i data-lucide="file-text" class="w-3 h-3"></i>
                    <span>View Receipt</span>
                  </button>
                </div>
              </div>

            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function reorderItems(items) {
  items.forEach(item => {
    addToCart(item.productId, item.quantity);
  });
  toggleCartDrawer(true);
}

function renderUserWishlist(container) {
  const wishlistProducts = appState.products.filter(p => appState.wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl p-10 text-center border border-[#e3ebe4]">
        <div class="w-16 h-16 bg-[#feebe3] text-[#c46d49] rounded-full flex items-center justify-center mx-auto mb-3">
          <i data-lucide="heart" class="w-8 h-8"></i>
        </div>
        <h4 class="font-bold text-base text-[#1b3826]">Your Wishlist is Empty</h4>
        <p class="text-xs text-[#5e6f64] mt-1">Tap the heart icon on any plant, soap, or oil to save it here!</p>
        <button onclick="switchView('shop')" class="mt-4 btn-plnts-primary px-5 py-2.5 text-xs">Explore Shop</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Saved Botanical Favorites (${wishlistProducts.length})</h3>
        <button onclick="clearWishlist()" class="text-xs text-[#c46d49] hover:underline font-bold">Clear All</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        ${wishlistProducts.map(p => `
          <div class="bg-white rounded-3xl p-4 border border-[#e3ebe4] flex flex-col justify-between">
            <div>
              <div class="h-40 rounded-2xl overflow-hidden bg-[#f5f2eb] relative mb-3">
                <img src="${p.image}" alt="${p.nameEn}" class="w-full h-full object-cover">
                <button 
                  onclick="toggleWishlist('${p.id}')"
                  class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white text-[#c46d49] flex items-center justify-center shadow"
                  title="Remove from Wishlist"
                >
                  <i data-lucide="heart" class="w-4 h-4 fill-current"></i>
                </button>
              </div>

              <span class="plnts-badge text-[9px] mb-1 inline-block">${p.categoryNameEn}</span>
              <h4 class="font-bold text-sm text-[#1b3826] leading-tight">${p.nameEn}</h4>
              <p class="text-[11px] text-[#5e6f64] line-clamp-1 mt-0.5">${p.tagline}</p>
            </div>

            <div class="mt-4 pt-3 border-t border-[#f0f4f0] flex items-center justify-between">
              <span class="font-black text-base text-[#1b3826]">₹${p.price}</span>
              <button 
                onclick="addToCart('${p.id}'); toggleWishlist('${p.id}');"
                class="btn-plnts-primary px-3 py-1.5 text-xs flex items-center gap-1.5"
              >
                <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function toggleWishlist(productId) {
  const index = appState.wishlist.indexOf(productId);
  if (index > -1) {
    appState.wishlist.splice(index, 1);
    showToast("Removed from Wishlist");
  } else {
    appState.wishlist.push(productId);
    showToast("Added to Wishlist ❤️");
  }
  saveWishlistToStorage();
  if (appState.currentView === 'user' && appState.userActiveTab === 'wishlist') {
    renderUserWishlist(document.getElementById('userDashboardContent'));
  }
}

function clearWishlist() {
  appState.wishlist = [];
  saveWishlistToStorage();
  renderUserWishlist(document.getElementById('userDashboardContent'));
}

function renderUserProfileTab(container) {
  container.innerHTML = `
    <div class="bg-white rounded-3xl p-6 md:p-8 border border-[#e3ebe4] max-w-xl">
      <h3 class="font-bold text-lg text-[#1b3826] font-editorial mb-1">Your Personal Profile & Delivery Address</h3>
      <p class="text-xs text-[#5e6f64] mb-6">Saved details will automatically pre-fill your checkout orders.</p>

      <form onsubmit="handleSaveUserProfile(event)" class="space-y-4 text-xs">
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Full Name</label>
          <input type="text" id="profName" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${appState.userProfile.name}" required>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#1b3826] mb-1">Phone Number</label>
            <input type="tel" id="profPhone" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${appState.userProfile.phone}" required>
          </div>
          <div>
            <label class="block font-bold text-[#1b3826] mb-1">Email Address</label>
            <input type="email" id="profEmail" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${appState.userProfile.email}" required>
          </div>
        </div>

        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Default Delivery Address</label>
          <textarea id="profAddress" rows="2" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>${appState.userProfile.address}</textarea>
        </div>

        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Postal Pincode</label>
          <input type="text" id="profPincode" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${appState.userProfile.pincode}" required>
        </div>

        <div class="pt-2 flex justify-end">
          <button type="submit" class="btn-plnts-primary px-6 py-2.5 text-xs font-bold">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  `;
}

function handleSaveUserProfile(event) {
  event.preventDefault();
  appState.userProfile.name = document.getElementById('profName').value.trim();
  appState.userProfile.phone = document.getElementById('profPhone').value.trim();
  appState.userProfile.email = document.getElementById('profEmail').value.trim();
  appState.userProfile.address = document.getElementById('profAddress').value.trim();
  appState.userProfile.pincode = document.getElementById('profPincode').value.trim();

  saveUserProfile();
  showToast("Profile details updated successfully!");
  renderUserDashboard();
}

function renderUserCareGuides(container) {
  container.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white rounded-3xl p-6 border border-[#e3ebe4]">
        <h3 class="font-bold text-lg text-[#1b3826] font-editorial mb-1">🌿 Personalized Plant Doctor & Care Reminders</h3>
        <p class="text-xs text-[#5e6f64] mb-4">Keep your living plants thriving with these nursery-tested guidelines.</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-2xl bg-[#f3f7f3] border border-[#bcd0bf] space-y-2">
            <span class="font-bold text-sm text-[#1b3826] block">Holy Basil (Tulsi)</span>
            <p class="text-[#5e6f64]">Requires 4-6 hours of morning sunlight. Water daily when soil surface feels dry. Pinch off flowering tips to promote bushy leaf growth.</p>
            <span class="inline-block text-[10px] font-bold text-[#1b3826] bg-white px-2 py-0.5 rounded-full">Watering: Daily</span>
          </div>

          <div class="p-4 rounded-2xl bg-[#f3f7f3] border border-[#bcd0bf] space-y-2">
            <span class="font-bold text-sm text-[#1b3826] block">Fragrant Jasmine</span>
            <p class="text-[#5e6f64]">Thrives in direct sunlight. Add vermicompost or cow dung manure once every 20 days during flowering season for large, fragrant blooms.</p>
            <span class="inline-block text-[10px] font-bold text-[#1b3826] bg-white px-2 py-0.5 rounded-full">Sun: 6+ Hours</span>
          </div>

          <div class="p-4 rounded-2xl bg-[#f3f7f3] border border-[#bcd0bf] space-y-2">
            <span class="font-bold text-sm text-[#1b3826] block">Golden Money Plant</span>
            <p class="text-[#5e6f64]">Perfect for bedrooms and work desks. Keep away from harsh midday direct sun. Water once every 3-4 days; mist leaves weekly.</p>
            <span class="inline-block text-[10px] font-bold text-[#1b3826] bg-white px-2 py-0.5 rounded-full">Low Maintenance</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// ADMIN DASHBOARD LOGIC (DAD'S PORTAL)
// ==========================================
function setAdminTab(tabName) {
  appState.adminActiveTab = tabName;

  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.className = "admin-tab-btn active px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 bg-[#1b3826] text-white shadow-sm";
    } else {
      btn.className = "admin-tab-btn px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 bg-white text-[#5e6f64] hover:bg-[#f3f7f3] border border-[#e3ebe4]";
    }
  });

  const contentContainer = document.getElementById('adminDashboardContent');
  if (!contentContainer) return;

  if (tabName === 'overview') {
    renderAdminOverview(contentContainer);
  } else if (tabName === 'orders') {
    renderAdminOrders(contentContainer);
  } else if (tabName === 'inventory') {
    renderAdminInventory(contentContainer);
  } else if (tabName === 'add') {
    renderAdminAddProduct(contentContainer);
  } else if (tabName === 'settings') {
    renderAdminSettingsTab(contentContainer);
  }

  lucide.createIcons();
}

function renderAdminDashboard() {
  setAdminTab(appState.adminActiveTab);
}

function renderAdminOverview(container) {
  const totalRevenue = appState.orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.grandTotal : 0), 0);
  const totalOrdersCount = appState.orders.length;
  const activeOrdersCount = appState.orders.filter(o => ['Order Placed', 'Packing', 'Shipped'].includes(o.status)).length;
  const totalProductsCount = appState.products.length;
  const totalStockUnits = appState.products.reduce((sum, p) => sum + Number(p.stockQty || 0), 0);
  const lowStockCount = appState.products.filter(p => p.stockQty !== undefined && Number(p.stockQty) > 0 && Number(p.stockQty) <= 5).length;

  container.innerHTML = `
    <div class="space-y-6">
      
      <!-- Top Analytics Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div class="stat-card bg-white p-5 rounded-3xl border border-[#e3ebe4] shadow-sm">
          <div class="w-10 h-10 rounded-2xl bg-[#eaf2eb] text-[#1b3826] flex items-center justify-center mb-3">
            <i data-lucide="indian-rupee" class="w-5 h-5"></i>
          </div>
          <span class="text-xs text-[#5e6f64] font-bold block uppercase tracking-wider">Total Revenue</span>
          <span class="text-2xl font-black text-[#1b3826] mt-0.5 block">₹${totalRevenue.toLocaleString('en-IN')}</span>
          <span class="text-[11px] text-[#2d5a3c] font-semibold mt-1 block">From ${totalOrdersCount} orders</span>
        </div>

        <div class="stat-card bg-white p-5 rounded-3xl border border-[#e3ebe4] shadow-sm">
          <div class="w-10 h-10 rounded-2xl bg-[#e0f2fe] text-[#075985] flex items-center justify-center mb-3">
            <i data-lucide="package-check" class="w-5 h-5"></i>
          </div>
          <span class="text-xs text-[#5e6f64] font-bold block uppercase tracking-wider">Active Orders</span>
          <span class="text-2xl font-black text-[#1b3826] mt-0.5 block">${activeOrdersCount}</span>
          <span class="text-[11px] text-[#075985] font-semibold mt-1 block">Needs Packing / Dispatch</span>
        </div>

        <div class="stat-card bg-white p-5 rounded-3xl border border-[#e3ebe4] shadow-sm">
          <div class="w-10 h-10 rounded-2xl bg-[#fef5e7] text-[#926017] flex items-center justify-center mb-3">
            <i data-lucide="layers" class="w-5 h-5"></i>
          </div>
          <span class="text-xs text-[#5e6f64] font-bold block uppercase tracking-wider">Catalog Products</span>
          <span class="text-2xl font-black text-[#1b3826] mt-0.5 block">${totalProductsCount}</span>
          <span class="text-[11px] text-[#926017] font-semibold mt-1 block">Live Plants, Soaps & Oils</span>
        </div>

        <div class="stat-card bg-white p-5 rounded-3xl border border-[#e3ebe4] shadow-sm">
          <div class="w-10 h-10 rounded-2xl bg-[#feebe3] text-[#c46d49] flex items-center justify-center mb-3">
            <i data-lucide="warehouse" class="w-5 h-5"></i>
          </div>
          <span class="text-xs text-[#5e6f64] font-bold block uppercase tracking-wider">Available Stock Units</span>
          <span class="text-2xl font-black text-[#1b3826] mt-0.5 block">${totalStockUnits}</span>
          <span class="text-[11px] text-[#c46d49] font-semibold mt-1 block">${lowStockCount} products low in stock (1–5)</span>
        </div>

      </div>

      <!-- Recent Orders Quick Table -->
      <div class="bg-white rounded-3xl p-6 border border-[#e3ebe4] shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Recent Store Orders</h3>
            <span class="text-xs text-[#5e6f64]">Direct WhatsApp and online checkout orders</span>
          </div>
          <button onclick="setAdminTab('orders')" class="text-xs text-[#1b3826] font-bold hover:underline">
            View All Orders →
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead class="text-[11px] font-bold text-[#5e6f64] uppercase border-b border-[#f0f4f0] pb-2">
              <tr>
                <th class="py-2.5 px-3">Order ID</th>
                <th class="py-2.5 px-3">Customer</th>
                <th class="py-2.5 px-3">Items</th>
                <th class="py-2.5 px-3">Amount</th>
                <th class="py-2.5 px-3">Status</th>
                <th class="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#f3f7f3]">
              ${appState.orders.slice(0, 5).map(o => `
                <tr class="hover:bg-[#faf8f5] transition">
                  <td class="py-3 px-3 font-mono font-bold text-[#1b3826]">#${o.orderId}</td>
                  <td class="py-3 px-3">
                    <span class="font-bold block">${o.name}</span>
                    <span class="text-[10px] text-[#5e6f64]">${o.phone}</span>
                  </td>
                  <td class="py-3 px-3 text-[#5e6f64]">${o.items.length} items (${o.items.map(i => i.nameEn.split(' ')[0]).join(', ')})</td>
                  <td class="py-3 px-3 font-black text-[#1b3826]">₹${o.grandTotal}</td>
                  <td class="py-3 px-3">
                    <span class="status-pill status-${o.status.toLowerCase().replace(' ', '')}">${o.status}</span>
                  </td>
                  <td class="py-3 px-3 text-right">
                    <button onclick="setAdminTab('orders')" class="btn-plnts-secondary px-3 py-1 text-[11px] font-bold">Manage</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;
}

function renderAdminOrders(container) {
  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Orders Management</h3>
          <span class="text-xs text-[#5e6f64]">Update delivery stages, ping customers on WhatsApp, and print invoices</span>
        </div>
        
        <div class="flex items-center gap-2">
          <button onclick="window.print()" class="btn-plnts-secondary px-3.5 py-2 text-xs flex items-center gap-1.5 font-bold">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i>
            <span>Print All Orders</span>
          </button>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-6 border border-[#e3ebe4] shadow-sm overflow-x-auto">
        <table class="w-full text-xs text-left">
          <thead class="text-[11px] font-bold text-[#5e6f64] uppercase border-b border-[#f0f4f0]">
            <tr>
              <th class="py-3 px-3">Order ID & Date</th>
              <th class="py-3 px-3">Customer & Delivery Address</th>
              <th class="py-3 px-3">Items Ordered</th>
              <th class="py-3 px-3">Payment</th>
              <th class="py-3 px-3">Status</th>
              <th class="py-3 px-3 text-right">Customer Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#f3f7f3]">
            ${appState.orders.map(order => `
              <tr class="hover:bg-[#faf8f5] transition">
                <td class="py-4 px-3 align-top">
                  <span class="font-mono font-black text-sm text-[#1b3826] block">#${order.orderId}</span>
                  <span class="text-[10px] text-[#5e6f64]">${order.date}</span>
                </td>

                <td class="py-4 px-3 align-top max-w-xs">
                  <span class="font-bold text-[#1b3826] block">${order.name}</span>
                  <span class="text-[11px] text-[#1b3826] font-semibold block">${order.phone}</span>
                  <span class="text-[11px] text-[#5e6f64] block leading-tight mt-0.5">${order.address}, PIN: ${order.pincode}</span>
                </td>

                <td class="py-4 px-3 align-top">
                  <div class="space-y-1">
                    ${order.items.map(i => `
                      <div class="text-[11px] text-[#1b2820]">
                        <span class="font-bold">${i.quantity}x</span> ${i.nameEn} ${i.variant ? `[${i.variant}]` : ''} - ₹${i.price * i.quantity}
                      </div>
                    `).join('')}
                    <div class="font-black text-[#1b3826] text-xs pt-1 border-t border-[#f0f4f0]">
                      Total: ₹${order.grandTotal} (${order.deliveryFee === 0 ? 'Free Delivery' : '₹50 Delivery'})
                    </div>
                  </div>
                </td>

                <td class="py-4 px-3 align-top">
                  <span class="font-bold uppercase text-[11px] px-2 py-0.5 rounded bg-[#f5f2eb] text-[#1b3826]">
                    ${order.payMethod}
                  </span>
                </td>

                <td class="py-4 px-3 align-top">
                  <select 
                    onchange="changeOrderStatus('${order.orderId}', this.value)"
                    class="text-xs font-bold rounded-xl border border-[#bcd0bf] px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#1b3826] bg-[#fbf9f6]"
                  >
                    <option value="Order Placed" ${order.status === 'Order Placed' ? 'selected' : ''}>Placed</option>
                    <option value="Packing" ${order.status === 'Packing' ? 'selected' : ''}>Packing</option>
                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                  </select>
                </td>

                <td class="py-4 px-3 align-top text-right space-y-1.5">
                  <button 
                    onclick="pingCustomerWhatsApp('${order.orderId}')"
                    class="w-full bg-[#eaf2eb] hover:bg-[#dbe8dd] text-[#1b3826] font-bold px-2.5 py-1 rounded-full text-[11px] flex items-center justify-center gap-1"
                    title="Send WhatsApp update to customer"
                  >
                    <i data-lucide="message-circle" class="w-3 h-3 text-[#1b3826]"></i>
                    <span>Ping WhatsApp</span>
                  </button>

                  <button 
                    onclick='showOrderSuccess(${JSON.stringify(order)})'
                    class="w-full btn-plnts-secondary px-2.5 py-1 text-[11px] font-bold flex items-center justify-center gap-1"
                  >
                    <i data-lucide="printer" class="w-3 h-3"></i>
                    <span>Print Invoice</span>
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function changeOrderStatus(orderId, newStatus) {
  const order = appState.orders.find(o => o.orderId === orderId);
  if (!order) return;

  order.status = newStatus;
  saveOrdersToStorage();
  showToast(`Order #${orderId} marked as ${newStatus}`);
  setAdminTab('orders');
}

function pingCustomerWhatsApp(orderId) {
  const order = appState.orders.find(o => o.orderId === orderId);
  if (!order) return;

  const text = `Hello ${order.name}! Your order #${order.orderId} from Rajas Garden is currently: *${order.status.toUpperCase()}*. Thank you for choosing our botanical nursery! Call us at ${STORE_INFO.phone} for any queries.`;
  const url = `https://wa.me/${order.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// ==========================================
// HELPERS: ESCAPE, PRODUCT FACTORY & IMAGE COMPRESSION
// ==========================================
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCategoryDisplayName(category) {
  const map = {
    plants: "Live Plants",
    soaps: "Herbal Soaps",
    oils: "Hair Oil"
  };
  return map[category] || "Garden Essentials";
}

function buildCatalogProduct({
  id,
  name,
  category,
  price,
  origPrice,
  oil500Price,
  badge,
  image,
  tagline,
  desc,
  rating,
  reviewsCount,
  inStock,
  stockQty,
  potSize,
  sunlight,
  watering
}) {
  const cleanDesc = (desc || '').trim();
  const autoTagline = (tagline || '').trim() || (cleanDesc.length > 95 ? cleanDesc.slice(0, 92).trim() + '...' : cleanDesc);
  const validOrigPrice = origPrice && origPrice > price ? origPrice : null;
  const discountLabel = validOrigPrice ? `${Math.round(((validOrigPrice - price) / validOrigPrice) * 100)}% OFF` : null;
  const resolvedImage = (image || '').trim() || CATEGORY_DEFAULT_IMAGES[category] || 'logo.png';

  let variants = null;
  if (category === 'oils') {
    const p500 = oil500Price && oil500Price > 0 ? oil500Price : Math.round(price * 1.85);
    const orig500 = validOrigPrice ? Math.round(validOrigPrice * 1.85) : null;
    variants = [
      { size: "250 ml", price: price, originalPrice: validOrigPrice, discount: discountLabel },
      { size: "500 ml", price: p500, originalPrice: orig500, discount: discountLabel }
    ];
  }

  return {
    id: id || `prod-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    category,
    categoryNameEn: getCategoryDisplayName(category),
    nameEn: name.trim(),
    tagline: autoTagline,
    price,
    originalPrice: validOrigPrice,
    discount: discountLabel,
    rating: rating !== undefined ? rating : 5.0,
    reviewsCount: reviewsCount !== undefined ? reviewsCount : 1,
    badge: (badge || '').trim() || "New Arrival",
    image: resolvedImage,
    inStock: inStock !== undefined ? inStock : Number(stockQty || 0) > 0,
    stockQty: Number.isFinite(Number(stockQty)) ? Math.max(0, Math.floor(Number(stockQty))) : 0,
    descriptionEn: cleanDesc,
    potSize: category === 'plants' ? (potSize || "6-inch Nursery Pot") : null,
    sunlight: category === 'plants' ? (sunlight || "Bright Sunlight") : null,
    watering: category === 'plants' ? (watering || "Daily moderate watering") : null,
    variants
  };
}

function compressImageFile(file, onDone) {
  if (!file || !file.type.startsWith('image/')) {
    alert("Please choose a valid image file (JPG, PNG, or WEBP).");
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxEdge = 640;
      let width = img.width;
      let height = img.height;

      if (width > maxEdge || height > maxEdge) {
        if (width >= height) {
          height = Math.round((height * maxEdge) / width);
          width = maxEdge;
        } else {
          width = Math.round((width * maxEdge) / height);
          height = maxEdge;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      onDone(dataUrl);
    };
    img.onerror = () => onDone(ev.target.result);
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

// ==========================================
// ADMIN INVENTORY & EDIT PRODUCT
// ==========================================
function renderAdminInventory(container) {
  if (!container) return;

  const filtered = appState.products.filter(p => {
    if (appState.adminInventoryCategory !== 'all' && p.category !== appState.adminInventoryCategory) {
      return false;
    }
    if (appState.adminInventorySearch) {
      const q = appState.adminInventorySearch.toLowerCase();
      return (
        p.nameEn.toLowerCase().includes(q) ||
        (p.descriptionEn || '').toLowerCase().includes(q) ||
        (p.categoryNameEn || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Catalog Inventory & Prices (${appState.products.length} items)</h3>
          <span class="text-xs text-[#5e6f64]">Edit prices, full descriptions, photos, or add as many new products as you want</span>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button onclick="appState.adminAddMode='bulk'; setAdminTab('add')" class="btn-plnts-secondary px-3.5 py-2 text-xs font-bold flex items-center gap-1.5">
            <i data-lucide="layers" class="w-3.5 h-3.5 text-[#1b3826]"></i>
            <span>Bulk Add Multiple</span>
          </button>
          <button onclick="appState.adminAddMode='single'; setAdminTab('add')" class="btn-plnts-primary px-4 py-2 text-xs flex items-center gap-1.5">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      <!-- Inventory Search & Category Filter -->
      <div class="bg-white rounded-2xl p-3.5 border border-[#e3ebe4] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-1.5 flex-wrap">
          ${[
            { key: 'all', label: `All (${appState.products.length})` },
            { key: 'plants', label: `Live Plants (${appState.products.filter(x => x.category === 'plants').length})` },
            { key: 'soaps', label: `Herbal Soaps (${appState.products.filter(x => x.category === 'soaps').length})` },
            { key: 'oils', label: `Hair Oil (${appState.products.filter(x => x.category === 'oils').length})` }
          ].map(tab => `
            <button
              type="button"
              onclick="setAdminInventoryCategory('${tab.key}')"
              class="px-3 py-1.5 rounded-full font-bold transition ${
                appState.adminInventoryCategory === tab.key
                  ? 'bg-[#1b3826] text-white'
                  : 'bg-[#f3f7f3] text-[#5e6f64] hover:text-[#1b3826]'
              }"
            >
              ${tab.label}
            </button>
          `).join('')}
        </div>

        <div class="relative w-full sm:w-64">
          <input
            type="text"
            value="${escapeHtml(appState.adminInventorySearch)}"
            oninput="handleAdminInventorySearch(this.value)"
            placeholder="Search name or description..."
            class="w-full pl-8 pr-3 py-1.5 border border-[#e3ebe4] rounded-full bg-[#faf8f5] focus:outline-none focus:border-[#1b3826]"
          >
          <i data-lucide="search" class="w-3.5 h-3.5 text-[#5e6f64] absolute left-2.5 top-2"></i>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-[#e3ebe4] shadow-sm overflow-x-auto">
        <table class="w-full text-xs text-left">
          <thead class="text-[11px] font-bold text-[#5e6f64] uppercase border-b border-[#f0f4f0]">
            <tr>
              <th class="py-3 px-3">Product & Description</th>
              <th class="py-3 px-3">Category</th>
              <th class="py-3 px-3">Current Price (₹)</th>
              <th class="py-3 px-3">Quantity</th>
              <th class="py-3 px-3">Stock Status</th>
              <th class="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#f3f7f3]">
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="6" class="py-8 text-center text-[#5e6f64]">No matching products found in inventory.</td>
              </tr>
            ` : filtered.map(p => `
              <tr class="hover:bg-[#faf8f5] transition">
                <td class="py-3.5 px-3 max-w-xs">
                  <div class="flex items-start gap-3">
                    <img src="${escapeHtml(p.image)}" onerror="this.onerror=null;this.src='logo.png';" alt="${escapeHtml(p.nameEn)}" class="w-11 h-11 rounded-xl object-cover bg-[#f5f2eb] flex-shrink-0 border border-[#e3ebe4]">
                    <div class="min-w-0">
                      <span class="font-bold text-[#1b3826] block truncate">${escapeHtml(p.nameEn)}</span>
                      <span class="text-[10px] text-[#5e6f64] line-clamp-2 leading-snug mt-0.5">${escapeHtml(p.descriptionEn || p.tagline || '')}</span>
                    </div>
                  </div>
                </td>

                <td class="py-3.5 px-3 whitespace-nowrap">
                  <span class="plnts-badge text-[10px]">${escapeHtml(p.categoryNameEn)}</span>
                </td>

                <td class="py-3.5 px-3">
                  <div class="flex items-center gap-1.5">
                    <span class="font-black text-[#1b3826]">₹</span>
                    <input 
                      type="number" 
                      id="price-input-${p.id}" 
                      value="${p.price}" 
                      min="1"
                      class="w-20 px-2 py-1 text-xs border border-[#bcd0bf] rounded-lg font-bold text-[#1b3826]"
                    >
                    <button 
                      onclick="saveProductPrice('${p.id}')"
                      class="btn-plnts-secondary px-2.5 py-1 text-[11px] font-bold"
                    >
                      Save
                    </button>
                  </div>
                </td>

                <td class="py-3.5 px-3 whitespace-nowrap">
                  <div class="flex items-center gap-1.5">
                    <input type="number" min="0" step="1" id="stock-qty-${p.id}" value="${Number(p.stockQty || 0)}" class="w-20 px-2 py-1 text-xs border border-[#bcd0bf] rounded-lg font-bold text-[#1b3826]" aria-label="Stock quantity for ${escapeHtml(p.nameEn)}">
                    <button onclick="saveProductStockQty('${p.id}')" class="btn-plnts-secondary px-2.5 py-1 text-[11px] font-bold">Save</button>
                  </div>
                </td>
                <td class="py-3.5 px-3 whitespace-nowrap">
                  <button 
                    onclick="toggleStockStatus('${p.id}')"
                    class="px-3 py-1 rounded-full text-[11px] font-bold ${
                      p.inStock 
                        ? 'bg-[#eaf2eb] text-[#1b3826] border border-[#bcd0bf]' 
                        : 'bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]'
                    }"
                  >
                    ${p.inStock ? '● In Stock' : '✕ Out of Stock'}
                  </button>
                </td>

                <td class="py-3.5 px-3 text-right whitespace-nowrap">
                  <div class="inline-flex items-center gap-2">
                    <button 
                      onclick="openEditProductModal('${p.id}')"
                      class="px-2.5 py-1 rounded-full bg-[#eaf2eb] hover:bg-[#dbe8dd] text-[#1b3826] font-bold text-[11px]"
                    >
                      Edit
                    </button>
                    <button 
                      onclick="deleteProduct('${p.id}')"
                      class="text-[#c46d49] hover:underline font-bold text-[11px]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function setAdminInventoryCategory(category) {
  appState.adminInventoryCategory = category;
  renderAdminInventory(document.getElementById('adminDashboardContent'));
}

function handleAdminInventorySearch(query) {
  appState.adminInventorySearch = query || '';
  renderAdminInventory(document.getElementById('adminDashboardContent'));
}

function saveProductPrice(productId) {
  const input = document.getElementById(`price-input-${productId}`);
  if (!input) return;

  const newPrice = parseFloat(input.value);
  if (isNaN(newPrice) || newPrice <= 0) {
    alert("Please enter a valid price greater than 0");
    return;
  }

  const p = appState.products.find(x => x.id === productId);
  if (p) {
    p.price = newPrice;
    if (p.variants && p.variants.length > 0) {
      p.variants[0].price = newPrice;
    }
    saveProductsToStorage();
    showToast(`Updated price for ${p.nameEn} to ₹${newPrice}`);
    renderProducts();
  }
}

function saveProductStockQty(productId) {
  const input = document.getElementById(`stock-qty-${productId}`);
  const quantity = Number(input?.value);
  if (!Number.isInteger(quantity) || quantity < 0) {
    alert('Enter a valid whole-number stock quantity (0 or more).');
    return;
  }
  const product = appState.products.find(item => item.id === productId);
  if (!product) return;
  product.stockQty = quantity;
  product.inStock = quantity > 0;
  saveProductsToStorage();
  showToast(`Stock updated: ${product.nameEn} — ${quantity} units`);
  renderAdminInventory(document.getElementById('adminDashboardContent'));
  renderProducts();
}

function toggleStockStatus(productId) {
  const p = appState.products.find(x => x.id === productId);
  if (p) {
    p.inStock = !p.inStock;
    saveProductsToStorage();
    showToast(`${p.nameEn} is now marked ${p.inStock ? 'In Stock' : 'Out of Stock'}`);
    renderAdminInventory(document.getElementById('adminDashboardContent'));
    renderProducts();
  }
}

function deleteProduct(productId) {
  if (!confirm("Are you sure you want to remove this product from Rajas Garden catalog?")) return;

  appState.products = appState.products.filter(p => p.id !== productId);
  appState.sessionAddedIds = appState.sessionAddedIds.filter(id => id !== productId);
  saveProductsToStorage();
  updateCategoryCounts();
  showToast("Product removed from catalog");
  if (appState.adminActiveTab === 'inventory') {
    renderAdminInventory(document.getElementById('adminDashboardContent'));
  } else if (appState.adminActiveTab === 'add') {
    renderAdminAddProduct(document.getElementById('adminDashboardContent'));
  }
  renderProducts();
}

function openEditProductModal(productId) {
  const p = appState.products.find(x => x.id === productId);
  if (!p) return;

  const modal = document.getElementById('editProductModal');
  const body = document.getElementById('editProductModalBody');
  if (!modal || !body) return;

  appState.pendingEditImageUrl = p.image || '';
  const price250 = p.variants && p.variants[0] ? p.variants[0].price : p.price;
  const price500 = p.variants && p.variants[1] ? p.variants[1].price : Math.round(p.price * 1.85);

  body.innerHTML = `
    <form onsubmit="handleUpdateProduct(event, '${p.id}')" class="space-y-4 text-xs">
      <div>
        <label class="block font-bold text-[#1b3826] mb-1">Product Name*</label>
        <input type="text" id="editProdName" value="${escapeHtml(p.nameEn)}" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Category*</label>
          <select id="editProdCategory" onchange="toggleEditOilFields(this.value)" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5] font-semibold">
            <option value="plants" ${p.category === 'plants' ? 'selected' : ''}>Live Plants</option>
            <option value="soaps" ${p.category === 'soaps' ? 'selected' : ''}>Herbal Soaps</option>
            <option value="oils" ${p.category === 'oils' ? 'selected' : ''}>Hair Oil (250ml & 500ml)</option>
          </select>
        </div>
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Selling Price / 250ml (₹)*</label>
          <input type="number" id="editProdPrice" value="${p.category === 'oils' ? price250 : p.price}" min="1" step="any" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>
        </div>
      </div>

      <div id="editOilVariantsRow" class="${p.category === 'oils' ? '' : 'hidden'} grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#fef5e7] p-3 rounded-2xl border border-[#fbd38d]">
        <div>
          <label class="block font-bold text-[#926017] mb-1">500 ml Bottle Price (₹)</label>
          <input type="number" id="editProd500Price" value="${price500}" min="1" step="any" class="w-full px-3 py-2 border border-[#fbd38d] rounded-xl bg-white">
        </div>
        <div class="flex items-end pb-1 text-[11px] text-[#926017]">
          Customers can switch cleanly between 250ml & 500ml bottles.
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Original MRP (₹) (Optional)</label>
          <input type="number" id="editProdOrigPrice" value="${p.originalPrice || ''}" min="1" step="any" placeholder="Leave blank for no MRP" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]">
        </div>
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Badge (Optional)</label>
          <input type="text" id="editProdBadge" value="${escapeHtml(p.badge || '')}" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]">
        </div>
      </div>

      <div>
        <label class="block font-bold text-[#1b3826] mb-1">Full Description*</label>
        <textarea id="editProdDesc" rows="3" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>${escapeHtml(p.descriptionEn || '')}</textarea>
      </div>

      <div>
        <label class="block font-bold text-[#1b3826] mb-1">Short Tagline (Optional)</label>
        <input type="text" id="editProdTagline" value="${escapeHtml(p.tagline || '')}" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]">
      </div>

      <div class="bg-[#f3f7f3] p-3.5 rounded-2xl border border-[#e3ebe4] space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <label class="font-bold text-[#1b3826]">Product Photo</label>
          <label class="cursor-pointer bg-white hover:bg-[#eaf2eb] text-[#1b3826] border border-[#bcd0bf] px-3 py-1 rounded-full font-bold text-[11px] inline-flex items-center gap-1">
            <i data-lucide="upload" class="w-3 h-3"></i>
            <span>Upload Photo</span>
            <input type="file" accept="image/*" class="hidden" onchange="handleEditImageUpload(event)">
          </label>
        </div>
        <div class="flex items-center gap-3">
          <img id="editImagePreview" src="${escapeHtml(p.image)}" onerror="this.onerror=null;this.src='logo.png';" class="w-12 h-12 rounded-xl object-cover border border-[#bcd0bf] bg-white flex-shrink-0">
          <input type="text" id="editProdImage" value="${escapeHtml(p.image && p.image.startsWith('data:') ? '' : (p.image || ''))}" placeholder="${p.image && p.image.startsWith('data:') ? 'Uploaded photo attached (or paste new URL)' : 'Image URL or leave as is'}" oninput="previewEditImageUrl(this.value)" class="flex-1 px-3 py-2 border border-[#e3ebe4] rounded-xl bg-white">
        </div>
      </div>

      <div class="pt-2 flex justify-end gap-2">
        <button type="button" onclick="closeEditProductModal()" class="px-4 py-2 text-[#5e6f64] font-semibold">Cancel</button>
        <button type="submit" class="btn-plnts-primary px-6 py-2.5 text-xs font-bold">Save Changes</button>
      </div>
    </form>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeEditProductModal() {
  const modal = document.getElementById('editProductModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  document.body.style.overflow = '';
}

function toggleEditOilFields(category) {
  const row = document.getElementById('editOilVariantsRow');
  if (!row) return;
  if (category === 'oils') row.classList.remove('hidden');
  else row.classList.add('hidden');
}

function previewEditImageUrl(val) {
  const clean = val.trim();
  if (clean) {
    appState.pendingEditImageUrl = clean;
    const img = document.getElementById('editImagePreview');
    if (img) img.src = clean;
  }
}

function handleEditImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  compressImageFile(file, (dataUrl) => {
    appState.pendingEditImageUrl = dataUrl;
    const img = document.getElementById('editImagePreview');
    if (img) img.src = dataUrl;
    const urlInput = document.getElementById('editProdImage');
    if (urlInput) urlInput.value = '';
    showToast("Photo ready! Click 'Save Changes' to update product.");
  });
}

function handleUpdateProduct(event, productId) {
  event.preventDefault();
  const idx = appState.products.findIndex(x => x.id === productId);
  if (idx === -1) return;

  const existing = appState.products[idx];
  const name = document.getElementById('editProdName').value.trim();
  const category = document.getElementById('editProdCategory').value;
  const price = parseFloat(document.getElementById('editProdPrice').value);
  const origPriceRaw = document.getElementById('editProdOrigPrice').value.trim();
  const origPrice = origPriceRaw ? parseFloat(origPriceRaw) : null;
  const oil500Input = document.getElementById('editProd500Price');
  const oil500Price = oil500Input && oil500Input.value ? parseFloat(oil500Input.value) : null;
  const badge = document.getElementById('editProdBadge').value.trim();
  const desc = document.getElementById('editProdDesc').value.trim();
  const tagline = document.getElementById('editProdTagline').value.trim();
  const typedUrl = document.getElementById('editProdImage').value.trim();
  const finalImage = typedUrl || appState.pendingEditImageUrl || existing.image;

  if (!name || isNaN(price) || price <= 0 || !desc) {
    alert("Please enter valid product name, price, and description.");
    return;
  }

  const updated = buildCatalogProduct({
    id: existing.id,
    name,
    category,
    price,
    origPrice,
    oil500Price,
    stockQty,
    badge,
    image: finalImage,
    tagline,
    desc,
    rating: existing.rating,
    reviewsCount: existing.reviewsCount,
    inStock: existing.inStock,
    potSize: existing.potSize,
    sunlight: existing.sunlight,
    watering: existing.watering
  });

  appState.products[idx] = updated;
  saveProductsToStorage();
  initializeProductVariants();
  updateCategoryCounts();
  closeEditProductModal();
  renderProducts();

  if (appState.adminActiveTab === 'inventory') {
    renderAdminInventory(document.getElementById('adminDashboardContent'));
  } else if (appState.adminActiveTab === 'add') {
    renderAdminAddProduct(document.getElementById('adminDashboardContent'));
  }
  showToast(`Updated "${name}" successfully!`);
}

// ==========================================
// ADMIN ADD UNLIMITED PRODUCTS (SINGLE & BULK)
// ==========================================
function renderAdminAddProduct(container) {
  if (!container) return;
  const mode = appState.adminAddMode || 'single';

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Top Mode Switcher -->
      <div class="bg-white rounded-3xl p-4 sm:p-5 border border-[#e3ebe4] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 class="font-bold text-lg text-[#1b3826] font-editorial">Add Products to Rajas Garden</h3>
          <p class="text-xs text-[#5e6f64]">Add as many plants, herbal soaps, or hair oils as you want with custom price and description.</p>
        </div>
        <div class="inline-flex bg-[#f3f7f3] p-1 rounded-full border border-[#e3ebe4] text-xs font-bold">
          <button
            type="button"
            onclick="switchAdminAddMode('single')"
            class="px-4 py-1.5 rounded-full transition ${mode === 'single' ? 'bg-[#1b3826] text-white shadow-sm' : 'text-[#5e6f64] hover:text-[#1b3826]'}"
          >
            + Single Product (Keep Adding)
          </button>
          <button
            type="button"
            onclick="switchAdminAddMode('bulk')"
            class="px-4 py-1.5 rounded-full transition ${mode === 'bulk' ? 'bg-[#1b3826] text-white shadow-sm' : 'text-[#5e6f64] hover:text-[#1b3826]'}"
          >
            ⚡ Bulk Add Many Rows
          </button>
        </div>
      </div>

      <div id="adminAddModeContainer"></div>
    </div>
  `;

  const inner = document.getElementById('adminAddModeContainer');
  if (mode === 'bulk') {
    renderBulkAddProductsPanel(inner);
  } else {
    renderSingleAddProductPanel(inner);
  }
  lucide.createIcons();
}

function switchAdminAddMode(mode) {
  appState.adminAddMode = mode;
  renderAdminAddProduct(document.getElementById('adminDashboardContent'));
}

function renderSingleAddProductPanel(container) {
  const sessionItems = appState.sessionAddedIds
    .map(id => appState.products.find(p => p.id === id))
    .filter(Boolean);

  const defaultImg = appState.pendingNewImageUrl || CATEGORY_DEFAULT_IMAGES.plants;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      <!-- Left: Add New Product Form -->
      <div class="lg:col-span-7 bg-white rounded-3xl p-6 md:p-7 border border-[#e3ebe4] shadow-sm">
        <form id="singleAddProductForm" onsubmit="handleAddNewProduct(event)" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-[#1b3826] mb-1">Product Name / Title*</label>
            <input type="text" id="newProdName" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5] focus:outline-none focus:ring-1 focus:ring-[#1b3826]" placeholder="e.g. Lavender Flowering Plant or Rosemary Hair Oil" required>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-[#1b3826] mb-1">Category*</label>
              <select id="newProdCategory" onchange="handleNewProdCategoryChange(this.value)" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5] font-semibold" required>
                <option value="plants">Live Plants</option>
                <option value="soaps">Herbal Soaps</option>
                <option value="oils">Hair Oil (250ml & 500ml)</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-[#1b3826] mb-1" id="newProdPriceLabel">Selling Price (₹)*</label>
              <input type="number" id="newProdPrice" min="1" step="any" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5] focus:outline-none focus:ring-1 focus:ring-[#1b3826]" placeholder="e.g. 150" required>
            </div>
          </div>

          <div>
            <label class="block font-bold text-[#1b3826] mb-1">Opening Stock Quantity*</label>
            <input type="number" id="newProdStockQty" min="0" step="1" value="0" class="w-full sm:w-48 px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>
            <p class="text-[10px] text-[#5e6f64] mt-1">Enter how many plants, soap bars, or oil bottles are currently available.</p>
          </div>

          <!-- Hair Oil 500ml Optional Price -->
          <div id="newOilVariantsRow" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#fef5e7] p-3 rounded-2xl border border-[#fbd38d]">
            <div>
              <label class="block font-bold text-[#926017] mb-1">500 ml Price (₹) (Optional)</label>
              <input type="number" id="newProd500Price" min="1" step="any" class="w-full px-3 py-2 border border-[#fbd38d] rounded-xl bg-white" placeholder="Auto ~1.85x if blank">
            </div>
            <div class="flex items-end pb-1 text-[11px] text-[#926017]">
              Selling Price above is used as the 250 ml bottle price.
            </div>
          </div>

          <div>
            <label class="block font-bold text-[#1b3826] mb-1">Product Description*</label>
            <textarea id="newProdDesc" rows="3" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5] focus:outline-none focus:ring-1 focus:ring-[#1b3826]" placeholder="Enter benefits, ingredients, usage, or plant care details..." required></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-[#1b3826] mb-1">Original MRP ₹ (Optional)</label>
              <input type="number" id="newProdOrigPrice" min="1" step="any" class="w-full px-3.5 py-2 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" placeholder="e.g. 200">
            </div>
            <div>
              <label class="block font-bold text-[#1b3826] mb-1">Badge (Optional)</label>
              <input type="text" id="newProdBadge" class="w-full px-3.5 py-2 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" placeholder="e.g. New / Pure">
            </div>
            <div>
              <label class="block font-bold text-[#1b3826] mb-1">Short Tagline (Optional)</label>
              <input type="text" id="newProdTagline" class="w-full px-3.5 py-2 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" placeholder="Auto from description">
            </div>
          </div>

          <!-- Flexible Image Upload / URL / Quick Botanical Presets -->
          <div class="bg-[#f3f7f3] p-4 rounded-2xl border border-[#e3ebe4] space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="font-bold text-[#1b3826]">Product Image (Upload, URL, or Quick Pick)</label>
              <label class="cursor-pointer bg-white hover:bg-[#eaf2eb] text-[#1b3826] border border-[#bcd0bf] px-3 py-1.5 rounded-full font-bold text-[11px] inline-flex items-center gap-1.5 shadow-2xs">
                <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                <span>Upload from Device</span>
                <input type="file" id="newProdImageFile" accept="image/*" class="hidden" onchange="handleNewProductImageUpload(event)">
              </label>
            </div>

            <div class="flex items-center gap-3">
              <img id="newProdImagePreview" src="${escapeHtml(defaultImg)}" onerror="this.onerror=null;this.src='logo.png';" class="w-14 h-14 rounded-2xl object-cover border border-[#bcd0bf] bg-white flex-shrink-0">
              <input type="text" id="newProdImage" oninput="handleNewProductImageUrlInput(this.value)" class="flex-1 px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-white" placeholder="Optional: paste image URL (auto botanical photo if blank)">
            </div>

            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-[10px] font-bold text-[#5e6f64] mr-1">Quick Pick:</span>
              ${QUICK_IMAGE_PRESETS.map((preset, i) => `
                <button
                  type="button"
                  onclick="selectNewProdPresetImage(${i})"
                  class="px-2.5 py-1 rounded-full bg-white hover:bg-[#1b3826] hover:text-white border border-[#e3ebe4] text-[10px] font-semibold text-[#1b3826] transition"
                >
                  ${preset.label}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-between gap-2">
            <button type="button" onclick="setAdminTab('inventory')" class="btn-plnts-secondary px-4 py-2.5 text-xs font-bold">
              View All Inventory (${appState.products.length})
            </button>
            <button type="submit" class="btn-plnts-primary px-6 py-3 text-xs font-bold flex items-center gap-1.5 shadow-sm">
              <i data-lucide="plus-circle" class="w-4 h-4"></i>
              <span>Add Product & Add Next</span>
            </button>
          </div>
        </form>
      </div>

      <!-- Right: Live Added Items List (Unlimited Continuous Addition) -->
      <div class="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#e3ebe4] shadow-sm space-y-4">
        <div class="flex items-center justify-between border-b border-[#f0f4f0] pb-3">
          <div>
            <h4 class="font-bold text-sm text-[#1b3826]">Added in This Session (${sessionItems.length})</h4>
            <span class="text-[11px] text-[#5e6f64]">Total Live Store Catalog: <b>${appState.products.length} items</b></span>
          </div>
          <button onclick="switchView('shop')" class="text-xs font-bold text-[#1b3826] hover:underline flex items-center gap-1">
            <span>View Shop</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>

        ${sessionItems.length === 0 ? `
          <div class="bg-[#faf8f5] rounded-2xl p-6 text-center border border-dashed border-[#bcd0bf] space-y-2">
            <div class="w-10 h-10 rounded-full bg-[#eaf2eb] text-[#1b3826] flex items-center justify-center mx-auto">
              <i data-lucide="sparkles" class="w-5 h-5"></i>
            </div>
            <p class="text-xs font-bold text-[#1b3826]">Ready for Unlimited Products</p>
            <p class="text-[11px] text-[#5e6f64] leading-relaxed">
              Enter product name, price, and description, then click <b>"Add Product & Add Next"</b>. The form resets automatically so you can add as many products as you want!
            </p>
          </div>
        ` : `
          <div class="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
            ${sessionItems.map(item => `
              <div class="flex items-start gap-3 p-3 rounded-2xl bg-[#faf8f5] border border-[#e3ebe4]">
                <img src="${escapeHtml(item.image)}" onerror="this.onerror=null;this.src='logo.png';" class="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-[#e3ebe4]">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-xs text-[#1b3826] truncate">${escapeHtml(item.nameEn)}</span>
                    <span class="font-black text-xs text-[#1b3826] flex-shrink-0">₹${item.price}</span>
                  </div>
                  <span class="text-[10px] font-bold text-[#2d5a3c]">${escapeHtml(item.categoryNameEn)}</span>
                  <p class="text-[11px] text-[#5e6f64] line-clamp-2 mt-0.5">${escapeHtml(item.descriptionEn)}</p>
                  <div class="flex items-center gap-3 mt-1.5 text-[10px] font-bold">
                    <button type="button" onclick="openEditProductModal('${item.id}')" class="text-[#1b3826] hover:underline">Edit</button>
                    <button type="button" onclick="deleteProduct('${item.id}')" class="text-[#c46d49] hover:underline">Remove</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

    </div>
  `;
}

function handleNewProdCategoryChange(category) {
  const oilRow = document.getElementById('newOilVariantsRow');
  const priceLabel = document.getElementById('newProdPriceLabel');
  if (category === 'oils') {
    if (oilRow) oilRow.classList.remove('hidden');
    if (priceLabel) priceLabel.textContent = 'Selling Price / 250ml (₹)*';
  } else {
    if (oilRow) oilRow.classList.add('hidden');
    if (priceLabel) priceLabel.textContent = 'Selling Price (₹)*';
  }

  const typedUrl = document.getElementById('newProdImage')?.value.trim();
  if (!typedUrl && !appState.pendingNewImageUrl.startsWith('data:')) {
    const preview = document.getElementById('newProdImagePreview');
    if (preview) preview.src = CATEGORY_DEFAULT_IMAGES[category] || 'logo.png';
  }
}

function handleNewProductImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  compressImageFile(file, (dataUrl) => {
    appState.pendingNewImageUrl = dataUrl;
    const preview = document.getElementById('newProdImagePreview');
    if (preview) preview.src = dataUrl;
    const urlInput = document.getElementById('newProdImage');
    if (urlInput) urlInput.value = '';
    showToast("Photo uploaded & compressed cleanly!");
  });
}

function handleNewProductImageUrlInput(val) {
  const clean = val.trim();
  appState.pendingNewImageUrl = clean;
  const cat = document.getElementById('newProdCategory')?.value || 'plants';
  const preview = document.getElementById('newProdImagePreview');
  if (preview) preview.src = clean || CATEGORY_DEFAULT_IMAGES[cat] || 'logo.png';
}

function selectNewProdPresetImage(index) {
  const preset = QUICK_IMAGE_PRESETS[index];
  if (!preset) return;
  appState.pendingNewImageUrl = preset.url;
  const urlInput = document.getElementById('newProdImage');
  const preview = document.getElementById('newProdImagePreview');
  if (urlInput) urlInput.value = preset.url;
  if (preview) preview.src = preset.url;
}

function handleAddNewProduct(event) {
  event.preventDefault();

  const name = document.getElementById('newProdName').value.trim();
  const category = document.getElementById('newProdCategory').value;
  const price = parseFloat(document.getElementById('newProdPrice').value);
  const stockQty = Math.max(0, Math.floor(Number(document.getElementById('newProdStockQty')?.value || 0)));
  const origPriceRaw = document.getElementById('newProdOrigPrice').value.trim();
  const origPrice = origPriceRaw ? parseFloat(origPriceRaw) : null;
  const oil500Raw = document.getElementById('newProd500Price')?.value.trim();
  const oil500Price = oil500Raw ? parseFloat(oil500Raw) : null;
  const badge = document.getElementById('newProdBadge').value.trim();
  const typedImage = document.getElementById('newProdImage').value.trim();
  const image = typedImage || appState.pendingNewImageUrl || CATEGORY_DEFAULT_IMAGES[category];
  const tagline = document.getElementById('newProdTagline').value.trim();
  const desc = document.getElementById('newProdDesc').value.trim();

  if (!name || isNaN(price) || price <= 0 || !desc) {
    alert("Please enter Product Name, Price, and Description.");
    return;
  }

  const newProd = buildCatalogProduct({
    name,
    category,
    price,
    origPrice,
    oil500Price,
    badge,
    image,
    tagline,
    desc
  });

  appState.products.unshift(newProd);
  appState.sessionAddedIds.unshift(newProd.id);
  appState.pendingNewImageUrl = '';

  saveProductsToStorage();
  initializeProductVariants();
  updateCategoryCounts();
  renderProducts();
  showToast(`Added "${name}" (₹${price})! Ready for next product.`);

  // Keep Admin right on the Add Product screen so Dad can immediately add the next item
  renderAdminAddProduct(document.getElementById('adminDashboardContent'));
  const nameField = document.getElementById('newProdName');
  if (nameField) nameField.focus();
}

// ==========================================
// BULK ADD MULTIPLE PRODUCTS PANEL
// ==========================================
function renderBulkAddProductsPanel(container) {
  container.innerHTML = `
    <div class="bg-white rounded-3xl p-6 border border-[#e3ebe4] shadow-sm space-y-4 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 class="font-bold text-base text-[#1b3826] font-editorial">Multi-Product Quick Entry</h4>
          <p class="text-[11px] text-[#5e6f64]">Add as many rows as you want with name, category, price, and description, then save all in one click.</p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="appendBulkProductRows(1)" class="btn-plnts-secondary px-3.5 py-2 text-xs font-bold">+ Add 1 Row</button>
          <button type="button" onclick="appendBulkProductRows(5)" class="btn-plnts-secondary px-3.5 py-2 text-xs font-bold">+ Add 5 Rows</button>
        </div>
      </div>

      <form onsubmit="handleSaveBulkProducts(event)" class="space-y-3">
        <div id="bulkProductRowsContainer" class="space-y-3"></div>

        <div class="pt-3 border-t border-[#f0f4f0] flex flex-wrap items-center justify-between gap-3">
          <span class="text-[11px] text-[#5e6f64]">Empty rows are skipped automatically. Image URL is optional (auto botanical photo used).</span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="setAdminTab('inventory')" class="px-4 py-2 text-[#5e6f64] font-bold">View Inventory</button>
            <button type="submit" class="btn-plnts-primary px-6 py-3 text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="check-circle" class="w-4 h-4"></i>
              <span>Save All Products to Store</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  `;

  appendBulkProductRows(appState.bulkRowsCount || 3, true);
}

function createBulkRowElement(rowNumber) {
  const row = document.createElement('div');
  row.className = 'bulk-prod-row grid grid-cols-1 md:grid-cols-12 gap-2.5 p-3.5 rounded-2xl bg-[#faf8f5] border border-[#e3ebe4] items-start';
  row.innerHTML = `
    <div class="md:col-span-3">
      <label class="block text-[10px] font-bold text-[#5e6f64] mb-1">Product #${rowNumber} Name*</label>
      <input type="text" class="bulk-name w-full px-3 py-2 border border-[#e3ebe4] rounded-xl bg-white" placeholder="e.g. Neem Soap / Jasmine">
    </div>
    <div class="md:col-span-2">
      <label class="block text-[10px] font-bold text-[#5e6f64] mb-1">Category</label>
      <select class="bulk-cat w-full px-2.5 py-2 border border-[#e3ebe4] rounded-xl bg-white font-semibold">
        <option value="plants">Live Plants</option>
        <option value="soaps">Herbal Soaps</option>
        <option value="oils">Hair Oil</option>
      </select>
    </div>
    <div class="md:col-span-1">
      <label class="block text-[10px] font-bold text-[#5e6f64] mb-1">Price (₹)*</label>
      <input type="number" min="1" step="any" class="bulk-price w-full px-2.5 py-2 border border-[#e3ebe4] rounded-xl bg-white" placeholder="150">
    </div>
    <div class="md:col-span-4">
      <label class="block text-[10px] font-bold text-[#5e6f64] mb-1">Description*</label>
      <input type="text" class="bulk-desc w-full px-3 py-2 border border-[#e3ebe4] rounded-xl bg-white" placeholder="Short benefits & details...">
    </div>
    <div class="md:col-span-2 flex items-end gap-1.5">
      <div class="flex-1">
        <label class="block text-[10px] font-bold text-[#5e6f64] mb-1">Image URL (Opt)</label>
        <input type="text" class="bulk-img w-full px-2.5 py-2 border border-[#e3ebe4] rounded-xl bg-white" placeholder="Auto photo">
      </div>
      <button type="button" onclick="removeBulkRow(this)" title="Remove Row" class="mb-0.5 p-2 rounded-xl text-[#c46d49] hover:bg-[#feebe3] transition">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    </div>
  `;
  return row;
}

function appendBulkProductRows(count, reset = false) {
  const container = document.getElementById('bulkProductRowsContainer');
  if (!container) return;
  if (reset) container.innerHTML = '';

  const startIdx = container.children.length;
  for (let i = 1; i <= count; i++) {
    container.appendChild(createBulkRowElement(startIdx + i));
  }
  lucide.createIcons();
}

function removeBulkRow(btn) {
  const container = document.getElementById('bulkProductRowsContainer');
  if (!container) return;
  if (container.children.length <= 1) {
    showToast("Keep at least one row to enter a product.");
    return;
  }
  const row = btn.closest('.bulk-prod-row');
  if (row) row.remove();
}

function handleSaveBulkProducts(event) {
  event.preventDefault();
  const rows = document.querySelectorAll('.bulk-prod-row');
  const toAdd = [];
  let incompleteError = false;

  rows.forEach(row => {
    const name = row.querySelector('.bulk-name')?.value.trim() || '';
    const category = row.querySelector('.bulk-cat')?.value || 'plants';
    const priceRaw = row.querySelector('.bulk-price')?.value.trim() || '';
    const price = parseFloat(priceRaw);
    const desc = row.querySelector('.bulk-desc')?.value.trim() || '';
    const image = row.querySelector('.bulk-img')?.value.trim() || '';

    const hasAnyInput = name || priceRaw || desc;
    if (!hasAnyInput) return; // Skip completely blank rows

    if (!name || isNaN(price) || price <= 0 || !desc) {
      incompleteError = true;
      row.classList.add('border-[#c46d49]', 'bg-[#fff5f2]');
      return;
    }

    row.classList.remove('border-[#c46d49]', 'bg-[#fff5f2]');
    toAdd.push(buildCatalogProduct({ name, category, price, desc, image }));
  });

  if (incompleteError) {
    alert("Some filled rows are missing Product Name, valid Price, or Description (highlighted in coral). Please complete them.");
    return;
  }

  if (toAdd.length === 0) {
    alert("Please fill in at least one product row with Name, Price, and Description.");
    return;
  }

  // Insert in order so first entered row appears at the top
  for (let i = toAdd.length - 1; i >= 0; i--) {
    appState.products.unshift(toAdd[i]);
    appState.sessionAddedIds.unshift(toAdd[i].id);
  }

  saveProductsToStorage();
  initializeProductVariants();
  updateCategoryCounts();
  renderProducts();
  showToast(`Added ${toAdd.length} new ${toAdd.length === 1 ? 'product' : 'products'} to catalog!`);
  renderBulkAddProductsPanel(document.getElementById('adminAddModeContainer'));
  lucide.createIcons();
}

function renderAdminSettingsTab(container) {
  container.innerHTML = `
    <div class="bg-white rounded-3xl p-6 md:p-8 border border-[#e3ebe4] max-w-xl">
      <h3 class="font-bold text-lg text-[#1b3826] font-editorial mb-1">Nursery & Store Settings</h3>
      <p class="text-xs text-[#5e6f64] mb-6">Manage business contact info, WhatsApp order recipient, and store hours.</p>

      <form onsubmit="handleSaveStoreSettingsFromAdmin(event)" class="space-y-4 text-xs">
        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Store Display Phone</label>
          <input type="text" id="adminSettingPhone" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${escapeHtml(STORE_INFO.phone)}" required>
        </div>

        <div>
          <label class="block font-bold text-[#1b3826] mb-1">WhatsApp Direct Order Mobile (with Country Code, no symbols)</label>
          <input type="text" id="adminSettingWa" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${escapeHtml(STORE_INFO.whatsappNumber)}" required>
        </div>

        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Nursery Physical Address</label>
          <textarea id="adminSettingAddress" rows="2" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" required>${escapeHtml(STORE_INFO.address)}</textarea>
        </div>

        <div>
          <label class="block font-bold text-[#1b3826] mb-1">Nursery Visiting Timings</label>
          <input type="text" id="adminSettingTiming" class="w-full px-3.5 py-2.5 border border-[#e3ebe4] rounded-xl bg-[#faf8f5]" value="${escapeHtml(STORE_INFO.timing)}" required>
        </div>

        <div class="pt-2 flex justify-end">
          <button type="submit" class="btn-plnts-primary px-6 py-2.5 text-xs font-bold">
            Update Store Details
          </button>
        </div>
      </form>
    </div>
  `;
}

function handleSaveStoreSettingsFromAdmin(event) {
  event.preventDefault();
  STORE_INFO.phone = document.getElementById('adminSettingPhone').value.trim();
  STORE_INFO.whatsappNumber = document.getElementById('adminSettingWa').value.trim();
  STORE_INFO.address = document.getElementById('adminSettingAddress').value.trim();
  STORE_INFO.timing = document.getElementById('adminSettingTiming').value.trim();

  localStorage.setItem('rajas_garden_settings', JSON.stringify(STORE_INFO));
  applyStoreInfoToDOM();
  showToast("Store settings updated successfully!");
}

// ==========================================
// STORAGE HELPERS (LOCALSTORAGE + SERVER FILE SYNC)
// ==========================================
function migrateLegacyProductLabels(productsList) {
  if (!Array.isArray(productsList)) return [];
  return productsList.map(item => {
    if (item && item.category === 'oils') {
      return { ...item, categoryNameEn: 'Hair Oil' };
    }
    return item;
  });
}

function saveProductsToStorage() {
  try {
    localStorage.setItem('rajas_garden_products', JSON.stringify(appState.products));
  } catch (e) {
    console.warn("localStorage quota note:", e);
  }

  if (window.location.protocol.startsWith('http') && appState.isAdminAuthenticated) {
    fetch('/api/catalog', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products: appState.products })
    }).then(async response => {
      if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.error || 'Catalog save failed'); }
    }).catch(err => { console.error('Server catalog save failed:', err); alert('The catalogue could not be saved to the server. Please sign in again and retry.'); });
  }
}

function loadProductsFromStorage() {
  const saved = localStorage.getItem('rajas_garden_products');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        appState.products = migrateLegacyProductLabels(parsed);
      }
    } catch (e) {
      console.error(e);
    }
  }
}

function syncCatalogFromServer() {
  if (!window.location.protocol.startsWith('http')) return;
  fetch('/api/catalog')
    .then(res => res.ok ? res.json() : null)
    .then(data => {
      if (data && Array.isArray(data.products) && data.products.length > 0) {
        appState.products = migrateLegacyProductLabels(data.products);
        try {
          localStorage.setItem('rajas_garden_products', JSON.stringify(appState.products));
        } catch (e) {
          console.warn(e);
        }
        initializeProductVariants();
        updateCategoryCounts();
        renderProducts();
        if (appState.currentView === 'admin') {
          renderAdminDashboard();
        }
      }
    })
    .catch(err => console.warn("Catalog sync unavailable:", err));
}

function saveOrdersToStorage() {
  localStorage.setItem('rajas_garden_orders', JSON.stringify(appState.orders));
}

function loadOrdersFromStorage() {
  const saved = localStorage.getItem('rajas_garden_orders');
  if (saved) {
    try {
      appState.orders = JSON.parse(saved);
    } catch (e) {
      console.error(e);
      appState.orders = [...INITIAL_ORDERS];
    }
  } else {
    appState.orders = [...INITIAL_ORDERS];
    saveOrdersToStorage();
  }
}

function saveWishlistToStorage() {
  localStorage.setItem('rajas_garden_wishlist', JSON.stringify(appState.wishlist));
}

function loadWishlistFromStorage() {
  const saved = localStorage.getItem('rajas_garden_wishlist');
  if (saved) {
    try {
      appState.wishlist = JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
  }
}

function saveUserProfile() {
  localStorage.setItem('rajas_garden_user_profile', JSON.stringify(appState.userProfile));
}

function loadUserProfile() {
  const saved = localStorage.getItem('rajas_garden_user_profile');
  if (saved) {
    try {
      appState.userProfile = JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
  }
}

function loadStoreSettings() {
  const saved = localStorage.getItem('rajas_garden_settings');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // If the saved address is the old dummy address, override with the user's new Cuddalore address
      if (parsed.address && parsed.address.includes('Pollachi')) {
        localStorage.removeItem('rajas_garden_settings');
      } else {
        Object.assign(STORE_INFO, parsed);
      }
    } catch (e) {
      console.error("Failed to parse settings", e);
    }
  }
  applyStoreInfoToDOM();
}

function applyStoreInfoToDOM() {
  const elHeroEn = document.getElementById('heroAddressEn');
  const elHeroPhone = document.getElementById('heroPhoneText');
  const elFooterEn = document.getElementById('footerAddressEn');
  const elFooterPhone = document.getElementById('footerPhoneText');
  const elTickerPhone = document.getElementById('tickerPhoneText');
  const elTickerPhoneLink = document.getElementById('tickerPhoneLink');

  if (elHeroEn) elHeroEn.textContent = STORE_INFO.address;
  if (elHeroPhone) elHeroPhone.textContent = STORE_INFO.phone;
  if (elFooterEn) elFooterEn.textContent = STORE_INFO.address;
  if (elFooterPhone) elFooterPhone.textContent = STORE_INFO.phone;
  if (elTickerPhone) elTickerPhone.textContent = STORE_INFO.phone;
  if (elTickerPhoneLink) elTickerPhoneLink.href = `tel:${STORE_INFO.phone.replace(/[^0-9]/g, '')}`;

  // Update logo images if present
  document.querySelectorAll('.store-logo-img').forEach(img => {
    img.src = STORE_INFO.logo || 'logo.png';
  });
}

function openStoreSettingsModal() {
  const modal = document.getElementById('storeSettingsModal');
  if (!modal) return;
  document.getElementById('settingsPhone').value = STORE_INFO.phone;
  document.getElementById('settingsWaNumber').value = STORE_INFO.whatsappNumber;
  document.getElementById('settingsAddressEn').value = STORE_INFO.address;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeStoreSettingsModal() {
  const modal = document.getElementById('storeSettingsModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function saveStoreSettings() {
  STORE_INFO.phone = document.getElementById('settingsPhone').value.trim();
  STORE_INFO.whatsappNumber = document.getElementById('settingsWaNumber').value.trim();
  STORE_INFO.address = document.getElementById('settingsAddressEn').value.trim();

  localStorage.setItem('rajas_garden_settings', JSON.stringify(STORE_INFO));
  applyStoreInfoToDOM();
  closeStoreSettingsModal();
  showToast("Store details updated!");
}

// ==========================================
// CATEGORY, SEARCH & SORT LOGIC
// ==========================================
function setCategoryFilter(category) {
  if (appState.currentView !== 'shop') {
    switchView('shop');
  }

  appState.activeCategory = category;

  document.querySelectorAll('.category-pill').forEach(pill => {
    if (pill.dataset.tab === category) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });

  updateFilterNotice();
  renderProducts();

  const productSection = document.getElementById('productGrid');
  if (productSection && window.scrollY > 400) {
    productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function handleSearch(query) {
  if (appState.currentView !== 'shop') {
    switchView('shop');
  }
  appState.searchQuery = query.trim().toLowerCase();
  updateFilterNotice();
  renderProducts();
}

function triggerSearch() {
  const query = document.getElementById('searchInput').value;
  handleSearch(query);
  const grid = document.getElementById('productGrid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth' });
}

function handleSortChange(sortOption) {
  appState.sortBy = sortOption;
  renderProducts();
}

function clearSearchAndFilter() {
  document.getElementById('searchInput').value = '';
  appState.searchQuery = '';
  setCategoryFilter('all');
}

function updateFilterNotice() {
  const noticeEl = document.getElementById('filterNotice');
  const noticeText = document.getElementById('filterNoticeText');
  const hasFilter = appState.activeCategory !== 'all' || appState.searchQuery.length > 0;

  if (hasFilter) {
    let parts = [];
    if (appState.activeCategory !== 'all') {
      const catNames = { plants: "Live Plants", soaps: "Herbal Soaps", oils: "Hair Oil" };
      parts.push(`Category: <b>${catNames[appState.activeCategory] || 'Products'}</b>`);
    }
    if (appState.searchQuery.length > 0) {
      parts.push(`Search: "<b>${escapeHtml(appState.searchQuery)}</b>"`);
    }
    noticeText.innerHTML = parts.join(' • ');
    noticeEl.classList.remove('hidden');
  } else {
    noticeEl.classList.add('hidden');
  }
}

function getFilteredProducts() {
  let list = appState.products.filter(item => {
    if (appState.activeCategory !== 'all' && item.category !== appState.activeCategory) {
      return false;
    }
    if (appState.searchQuery) {
      const q = appState.searchQuery;
      const matchEn = (item.nameEn || '').toLowerCase().includes(q);
      const matchDesc = (item.descriptionEn || '').toLowerCase().includes(q);
      const matchCat = (item.category || '').toLowerCase().includes(q) || (item.categoryNameEn || '').toLowerCase().includes(q);
      const matchTagline = (item.tagline || '').toLowerCase().includes(q);
      return matchEn || matchDesc || matchCat || matchTagline;
    }
    return true;
  });

  if (appState.sortBy === 'price-low') {
    list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
  } else if (appState.sortBy === 'price-high') {
    list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
  } else if (appState.sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function getEffectivePrice(product) {
  if (product.variants && product.variants.length > 0) {
    const variantIdx = appState.selectedVariants[product.id] || 0;
    return product.variants[variantIdx].price;
  }
  return product.price;
}

function getEffectiveOriginalPrice(product) {
  if (product.variants && product.variants.length > 0) {
    const variantIdx = appState.selectedVariants[product.id] || 0;
    return product.variants[variantIdx].originalPrice;
  }
  return product.originalPrice;
}

function getEffectiveDiscount(product) {
  if (product.variants && product.variants.length > 0) {
    const variantIdx = appState.selectedVariants[product.id] || 0;
    return product.variants[variantIdx].discount;
  }
  return product.discount;
}

// ==========================================
// PLNTS PRODUCT CARD RENDERING
// ==========================================
function renderProducts() {
  updateCategoryCounts();
  const container = document.getElementById('productGrid');
  const emptyState = document.getElementById('emptyState');
  const countText = document.getElementById('resultsCount');
  if (!container) return;

  const items = getFilteredProducts();
  if (countText) countText.textContent = `Showing ${items.length} ${items.length === 1 ? 'botanical item' : 'botanical items'}`;

  if (items.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  container.innerHTML = items.map(product => {
    const isOil = product.category === 'oils';
    const currentPrice = getEffectivePrice(product);
    const originalPrice = getEffectiveOriginalPrice(product);
    const discount = getEffectiveDiscount(product);
    const currentQty = appState.productQuantities[product.id] || 1;
    const isFav = appState.wishlist.includes(product.id);

    let variantHtml = '';
    if (isOil && product.variants) {
      const activeIdx = appState.selectedVariants[product.id] || 0;
      variantHtml = `
        <div class="mt-3 pt-2.5 border-t border-[#f0f4f0]">
          <span class="block text-[11px] font-bold text-[#5e6f64] mb-1.5 uppercase tracking-wider">Bottle Volume:</span>
          <div class="flex items-center gap-1.5">
            ${product.variants.map((v, idx) => `
              <button 
                type="button"
                onclick="selectProductVariant('${product.id}', ${idx})"
                class="variant-btn flex-1 ${activeIdx === idx ? 'active' : ''}"
              >
                ${escapeHtml(v.size)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    let specSnippet = '';
    if (product.category === 'plants') {
      specSnippet = `
        <div class="mt-2.5 flex items-center gap-2 text-[11px] text-[#5e6f64]">
          <span class="inline-flex items-center gap-1 bg-[#f3f7f3] text-[#1b3826] px-2.5 py-1 rounded-full font-medium">
            <i data-lucide="sun" class="w-3 h-3 text-[#d4a34b]"></i> ${escapeHtml(product.sunlight ? product.sunlight.split('(')[0] : 'Sunlight')}
          </span>
          <span class="inline-flex items-center gap-1 bg-[#f5f2eb] text-[#5e6f64] px-2.5 py-1 rounded-full font-medium">
            <i data-lucide="package" class="w-3 h-3"></i> ${escapeHtml(product.potSize || 'Nursery Pot')}
          </span>
        </div>
      `;
    } else if (product.category === 'soaps') {
      specSnippet = `
        <div class="mt-2.5 flex items-center gap-2 text-[11px] text-[#5e6f64]">
          <span class="inline-flex items-center gap-1 bg-[#feebe3] text-[#c46d49] px-2.5 py-1 rounded-full font-semibold">
            <i data-lucide="sparkles" class="w-3 h-3"></i> 100g Bar
          </span>
          <span class="inline-flex items-center gap-1 bg-[#f3f7f3] text-[#1b3826] px-2.5 py-1 rounded-full font-semibold">
            <i data-lucide="check" class="w-3 h-3"></i> 100% Organic
          </span>
        </div>
      `;
    } else if (product.category === 'oils') {
      specSnippet = `
        <div class="mt-2.5 flex items-center gap-2 text-[11px] text-[#5e6f64]">
          <span class="inline-flex items-center gap-1 bg-[#fef5e7] text-[#926017] px-2.5 py-1 rounded-full font-bold">
            <i data-lucide="droplet" class="w-3 h-3 text-[#d4a34b]"></i> Pure Herbal Hair Oil
          </span>
        </div>
      `;
    }

    return `
      <div class="plnts-product-card group">
        
        <!-- Product Image & Soft Badges -->
        <div class="relative bg-[#f5f2eb] h-56 overflow-hidden cursor-pointer rounded-t-3xl" onclick="openProductModal('${product.id}')">
          <img 
            src="${escapeHtml(product.image)}" 
            onerror="this.onerror=null;this.src='logo.png';"
            alt="${escapeHtml(product.nameEn)}" 
            class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          >
          
          <div class="absolute top-3 left-3 flex flex-col gap-1.5">
            <span class="plnts-badge shadow-sm">
              ${escapeHtml(product.categoryNameEn)}
            </span>
            ${discount ? `
              <span class="plnts-badge-sale shadow-sm">
                ${escapeHtml(discount)}
              </span>
            ` : ''}
          </div>

          <!-- Wishlist Heart Button -->
          <button 
            type="button"
            onclick="event.stopPropagation(); toggleWishlist('${product.id}')"
            class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 text-[#1b3826] hover:text-[#c46d49] shadow-sm flex items-center justify-center transition"
            title="Save to Wishlist"
          >
            <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'text-[#c46d49] fill-current' : ''}"></i>
          </button>

          <div class="absolute inset-x-0 bottom-0 py-2 bg-[#1b3826]/75 text-white text-[11px] font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
            Click to view care guide & details
          </div>
        </div>

        <!-- Product Card Body -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          
          <div>
            <div class="flex items-center gap-1 text-xs mb-1.5">
              <div class="flex items-center text-[#d4a34b]">
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
              </div>
              <span class="font-bold text-[#1b2820] ml-1">${product.rating}</span>
              <span class="text-[#5e6f64] text-[11px]">(${product.reviewsCount})</span>
            </div>

            <h3 
              class="font-bold text-[#1b3826] text-base leading-snug hover:text-[#2d5a3c] transition cursor-pointer"
              onclick="openProductModal('${product.id}')"
            >
              ${escapeHtml(product.nameEn)}
            </h3>

            <p class="text-xs text-[#5e6f64] mt-1 line-clamp-2 leading-relaxed">
              ${escapeHtml(product.tagline || product.descriptionEn || '')}
            </p>

            ${specSnippet}

            ${variantHtml}
          </div>

          <div class="mt-4 pt-3.5 border-t border-[#f0f4f0]">
            
            <div class="flex items-center justify-between mb-3.5">
              <div class="flex items-baseline gap-2">
                <span class="text-2xl font-black text-[#1b3826]">₹${currentPrice}</span>
                ${originalPrice ? `
                  <span class="text-xs text-[#8fae93] line-through">₹${originalPrice}</span>
                ` : ''}
              </div>
              
              <div class="plnts-qty-stepper">
                <button type="button" class="plnts-qty-btn" onclick="adjustCardQuantity('${product.id}', -1)" title="Decrease">-</button>
                <span class="plnts-qty-val" id="qty-val-${product.id}">${currentQty}</span>
                <button type="button" class="plnts-qty-btn" onclick="adjustCardQuantity('${product.id}', 1)" title="Increase">+</button>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button 
                type="button" 
                onclick="addToCart('${product.id}')"
                class="btn-plnts-primary py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95"
              >
                <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                <span>Add to Cart</span>
              </button>

              <button 
                type="button" 
                onclick="buyNow('${product.id}')"
                class="btn-plnts-secondary py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95"
              >
                <i data-lucide="zap" class="w-3.5 h-3.5 text-[#1b3826]"></i>
                <span>Buy Now</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    `;
  }).join('');

  lucide.createIcons();
}

function adjustCardQuantity(productId, delta) {
  let current = appState.productQuantities[productId] || 1;
  current += delta;
  if (current < 1) current = 1;
  if (current > 50) current = 50;
  appState.productQuantities[productId] = current;

  const el = document.getElementById(`qty-val-${productId}`);
  if (el) el.textContent = current;
}

function selectProductVariant(productId, variantIndex) {
  appState.selectedVariants[productId] = variantIndex;
  renderProducts();
}

// ==========================================
// CART MANAGEMENT
// ==========================================
function addToCart(productId, explicitQty = null) {
  const product = appState.products.find(p => p.id === productId);
  if (!product) return;

  const qtyToAdd = explicitQty !== null ? explicitQty : (appState.productQuantities[productId] || 1);
  let variantLabel = null;
  let unitPrice = product.price;
  let originalPrice = product.originalPrice;

  if (product.variants && product.variants.length > 0) {
    const vIdx = appState.selectedVariants[productId] || 0;
    const variantObj = product.variants[vIdx];
    variantLabel = variantObj.size;
    unitPrice = variantObj.price;
    originalPrice = variantObj.originalPrice;
  }

  const cartItemKey = variantLabel ? `${product.id}_${variantLabel}` : product.id;
  const existingIndex = appState.cart.findIndex(item => item.cartKey === cartItemKey);

  if (existingIndex > -1) {
    appState.cart[existingIndex].quantity += qtyToAdd;
  } else {
    appState.cart.push({
      cartKey: cartItemKey,
      productId: product.id,
      nameEn: product.nameEn,
      category: product.category,
      variant: variantLabel,
      price: unitPrice,
      originalPrice: originalPrice,
      image: product.image,
      quantity: qtyToAdd
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Added ${qtyToAdd}x ${product.nameEn} to your green cart!`);

  appState.productQuantities[productId] = 1;
  const el = document.getElementById(`qty-val-${productId}`);
  if (el) el.textContent = 1;
}

function buyNow(productId) {
  addToCart(productId);
  toggleCartDrawer(true);
}

function updateCartItemQuantity(cartKey, delta) {
  const index = appState.cart.findIndex(i => i.cartKey === cartKey);
  if (index === -1) return;

  appState.cart[index].quantity += delta;
  if (appState.cart[index].quantity <= 0) {
    appState.cart.splice(index, 1);
    showToast("Item removed from cart");
  }

  saveCartToStorage();
  updateCartUI();
}

function removeCartItem(cartKey) {
  appState.cart = appState.cart.filter(i => i.cartKey !== cartKey);
  saveCartToStorage();
  updateCartUI();
  showToast("Item removed from cart");
}

function clearCart() {
  appState.cart = [];
  saveCartToStorage();
  updateCartUI();
}

function saveCartToStorage() {
  localStorage.setItem('rajas_garden_cart', JSON.stringify(appState.cart));
}

function loadCartFromStorage() {
  const saved = localStorage.getItem('rajas_garden_cart');
  if (saved) {
    try {
      appState.cart = JSON.parse(saved);
    } catch (e) {
      console.error("Cart load failed", e);
      appState.cart = [];
    }
  }
}

function getCartTotals() {
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemsCount = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const freeThreshold = 499;
  const deliveryFee = subtotal >= freeThreshold || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  return { subtotal, deliveryFee, grandTotal, totalItemsCount, freeThreshold };
}

function updateCartUI() {
  const { subtotal, deliveryFee, grandTotal, totalItemsCount, freeThreshold } = getCartTotals();

  const badgeCount = document.getElementById('cartBadgeCount');
  const totalHeader = document.getElementById('cartTotalHeader');
  const drawerCount = document.getElementById('cartDrawerCount');

  if (badgeCount) badgeCount.textContent = totalItemsCount;
  if (totalHeader) totalHeader.textContent = `₹${subtotal}`;
  if (drawerCount) drawerCount.textContent = totalItemsCount;

  const freeText = document.getElementById('freeDeliveryText');
  const freeRemaining = document.getElementById('freeDeliveryRemaining');
  const freeBar = document.getElementById('freeDeliveryBar');

  if (subtotal >= freeThreshold) {
    if (freeText) freeText.textContent = "🎉 You unlocked FREE Express Shipping!";
    if (freeRemaining) freeRemaining.textContent = "FREE";
    if (freeBar) {
      freeBar.style.width = "100%";
      freeBar.className = "bg-[#1b3826] h-2 rounded-full transition-all duration-300";
    }
  } else {
    const diff = freeThreshold - subtotal;
    if (freeText) freeText.textContent = `Add items worth ₹${diff} more for FREE Delivery`;
    if (freeRemaining) freeRemaining.textContent = `₹${diff} left`;
    const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
    if (freeBar) freeBar.style.width = `${pct}%`;
  }

  const subtotalEl = document.getElementById('cartSubtotalText');
  const deliveryEl = document.getElementById('cartDeliveryText');
  const grandTotalEl = document.getElementById('cartGrandTotalText');

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
  if (deliveryEl) deliveryEl.textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
  if (grandTotalEl) grandTotalEl.textContent = `₹${grandTotal}`;

  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  if (appState.cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 px-4">
        <div class="w-16 h-16 bg-[#eaf2eb] text-[#1b3826] rounded-full flex items-center justify-center mx-auto mb-3">
          <i data-lucide="shopping-bag" class="w-8 h-8"></i>
        </div>
        <p class="font-bold text-[#1b3826] text-sm">Your cart is empty</p>
        <p class="text-xs text-[#5e6f64] mt-1">Explore our live plants, herbal soaps, and herbal hair oils!</p>
        <button 
          onclick="toggleCartDrawer(false); switchView('shop');" 
          class="mt-4 btn-plnts-primary text-xs px-5 py-2.5"
        >
          Explore Botanical Garden
        </button>
      </div>
    `;
    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    if (checkoutBtn) checkoutBtn.disabled = true;
    lucide.createIcons();
    return;
  }

  const checkoutBtn = document.getElementById('cartCheckoutBtn');
  if (checkoutBtn) checkoutBtn.disabled = false;

  container.innerHTML = appState.cart.map(item => `
    <div class="flex items-center gap-3.5 py-3.5 first:pt-0">
      
      <!-- LEFT SIDE: Thumbnail Image -->
      <div class="w-16 h-16 rounded-2xl overflow-hidden bg-[#f5f2eb] flex-shrink-0 border border-[#e3ebe4]">
        <img src="${escapeHtml(item.image)}" onerror="this.onerror=null;this.src='logo.png';" alt="${escapeHtml(item.nameEn)}" class="w-full h-full object-cover">
      </div>

      <!-- CENTER: Title & Price -->
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-[#1b3826] text-xs truncate leading-tight">${escapeHtml(item.nameEn)}</h4>
        
        <div class="flex items-center gap-2 mt-1">
          ${item.variant ? `
            <span class="bg-[#fef5e7] text-[#926017] text-[10px] font-bold px-2 py-0.5 rounded-full">
              ${escapeHtml(item.variant)}
            </span>
          ` : ''}
          <span class="font-black text-xs text-[#1b3826]">₹${item.price}</span>
          ${item.originalPrice ? `
            <span class="text-[10px] text-[#8fae93] line-through">₹${item.originalPrice}</span>
          ` : ''}
        </div>
      </div>

      <!-- RIGHT SIDE: Stepper +1 / -1 -->
      <div class="flex flex-col items-end gap-1.5 flex-shrink-0">
        <div class="plnts-qty-stepper">
          <button 
            type="button" 
            class="plnts-qty-btn text-xs" 
            onclick="updateCartItemQuantity('${item.cartKey}', -1)"
            title="Decrease"
          >
            -
          </button>
          <span class="plnts-qty-val text-xs min-w-[26px]">${item.quantity}</span>
          <button 
            type="button" 
            class="plnts-qty-btn text-xs" 
            onclick="updateCartItemQuantity('${item.cartKey}', 1)"
            title="Increase"
          >
            +
          </button>
        </div>

        <div class="flex items-center gap-2">
          <span class="text-xs font-black text-[#1b3826]">₹${item.price * item.quantity}</span>
          <button 
            type="button" 
            onclick="removeCartItem('${item.cartKey}')"
            class="text-[#8fae93] hover:text-[#c46d49] transition"
            title="Remove item"
          >
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>

    </div>
  `).join('');

  lucide.createIcons();
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');

  if (open) {
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    overlay.classList.add('opacity-100');
    drawer.classList.remove('translate-x-full');
    drawer.classList.add('translate-x-0');
    document.body.style.overflow = 'hidden';
  } else {
    overlay.classList.add('opacity-0', 'pointer-events-none');
    overlay.classList.remove('opacity-100');
    drawer.classList.add('translate-x-full');
    drawer.classList.remove('translate-x-0');
    document.body.style.overflow = '';
  }
}

// ==========================================
// PRODUCT DETAIL MODAL
// ==========================================
function openProductModal(productId) {
  const product = appState.products.find(p => p.id === productId);
  if (!product) return;

  const currentPrice = getEffectivePrice(product);
  const origPrice = getEffectiveOriginalPrice(product);
  const isOil = product.category === 'oils';
  const activeVarIdx = appState.selectedVariants[productId] || 0;

  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2">
      
      <div class="h-64 md:h-full bg-[#f5f2eb] relative">
        <img src="${escapeHtml(product.image)}" onerror="this.onerror=null;this.src='logo.png';" alt="${escapeHtml(product.nameEn)}" class="w-full h-full object-cover">
        <div class="absolute top-4 left-4 bg-[#1b3826] text-white font-bold text-xs px-3 py-1 rounded-full shadow">
          ${escapeHtml(product.categoryNameEn)}
        </div>
      </div>

      <div class="p-6 md:p-8 flex flex-col justify-between space-y-4 max-h-[85vh] overflow-y-auto">
        <div>
          <div class="flex items-center gap-1 text-[#d4a34b] text-xs mb-1">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
            <span class="font-bold text-[#1b2820]">${product.rating}</span>
            <span class="text-[#5e6f64]">(${product.reviewsCount} customer reviews)</span>
          </div>

          <h2 class="text-xl sm:text-2xl font-black font-editorial text-[#1b3826] leading-snug">${escapeHtml(product.nameEn)}</h2>
          <p class="text-xs text-[#5e6f64] font-medium mt-1">${escapeHtml(product.tagline || '')}</p>

          <div class="mt-3 flex items-baseline gap-2">
            <span class="text-2xl font-black text-[#1b3826]">₹${currentPrice}</span>
            ${origPrice ? `<span class="text-sm text-[#8fae93] line-through">₹${origPrice}</span>` : ''}
            <span class="bg-[#feebe3] text-[#c46d49] text-xs font-bold px-2.5 py-0.5 rounded-full">Special Offer</span>
          </div>

          ${isOil && product.variants ? `
            <div class="mt-4 pt-3 border-t border-[#f0f4f0]">
              <label class="block text-xs font-bold text-[#1b3826] mb-2 uppercase tracking-wider">Select Bottle Volume:</label>
              <div class="flex items-center gap-2">
                ${product.variants.map((v, idx) => `
                  <button 
                    type="button" 
                    onclick="selectVariantFromModal('${product.id}', ${idx})"
                    class="variant-btn flex-1 py-2 ${activeVarIdx === idx ? 'active' : ''}"
                  >
                    ${escapeHtml(v.size)} (₹${v.price})
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="mt-4 text-xs leading-relaxed text-[#5e6f64] bg-[#fbf9f6] p-4 rounded-2xl border border-[#e3ebe4]">
            <span class="font-bold text-[#1b3826] block mb-1">Plant & Wellness Profile:</span>
            <p>${escapeHtml(product.descriptionEn || '')}</p>
          </div>

          <div class="mt-4 space-y-1.5 text-xs text-[#2d3a31]">
            ${product.sunlight ? `
              <div class="flex items-center gap-2">
                <i data-lucide="sun" class="w-4 h-4 text-[#d4a34b]"></i>
                <span><b>Sunlight:</b> ${product.sunlight}</span>
              </div>
            ` : ''}
            ${product.watering ? `
              <div class="flex items-center gap-2">
                <i data-lucide="droplet" class="w-4 h-4 text-[#2d5a3c]"></i>
                <span><b>Watering Routine:</b> ${product.watering}</span>
              </div>
            ` : ''}
            ${product.potSize ? `
              <div class="flex items-center gap-2">
                <i data-lucide="package" class="w-4 h-4 text-[#1b3826]"></i>
                <span><b>Pot Size:</b> ${product.potSize}</span>
              </div>
            ` : ''}
            ${product.ingredientsEn ? `
              <div class="flex items-start gap-2">
                <i data-lucide="check-circle" class="w-4 h-4 text-[#1b3826] flex-shrink-0 mt-0.5"></i>
                <span><b>Ingredients:</b> ${product.ingredientsEn}</span>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="pt-2 flex items-center gap-3">
          <button 
            type="button" 
            onclick="addToCart('${product.id}'); closeProductModal();"
            class="flex-1 btn-plnts-primary py-3 px-4 text-xs flex items-center justify-center gap-2"
          >
            <i data-lucide="shopping-bag" class="w-4 h-4"></i>
            <span>Add to Cart</span>
          </button>

          <button 
            type="button" 
            onclick="buyNow('${product.id}'); closeProductModal();"
            class="flex-1 btn-plnts-secondary py-3 px-4 text-xs flex items-center justify-center gap-2"
          >
            <i data-lucide="zap" class="w-4 h-4 text-[#1b3826]"></i>
            <span>Buy Now</span>
          </button>
        </div>
      </div>

    </div>
  `;

  document.getElementById('productModal').classList.remove('hidden');
  document.getElementById('productModal').classList.add('flex');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function selectVariantFromModal(productId, variantIdx) {
  appState.selectedVariants[productId] = variantIdx;
  openProductModal(productId);
  renderProducts();
}

function closeProductModal() {
  document.getElementById('productModal').classList.add('hidden');
  document.getElementById('productModal').classList.remove('flex');
  document.body.style.overflow = '';
}

// ==========================================
// CHECKOUT & BUY NOW PROCESS
// ==========================================
function openCheckoutModal() {
  if (appState.cart.length === 0) {
    showToast("Your cart is empty. Please add items first.");
    return;
  }

  toggleCartDrawer(false);

  const { subtotal, deliveryFee, grandTotal, totalItemsCount } = getCartTotals();

  document.getElementById('checkoutItemCount').textContent = totalItemsCount;
  document.getElementById('checkoutTotalAmount').textContent = `₹${grandTotal}`;

  // Pre-fill user profile if available
  const custName = document.getElementById('custName');
  const custPhone = document.getElementById('custPhone');
  const custAddress = document.getElementById('custAddress');
  const custPincode = document.getElementById('custPincode');

  if (custName && !custName.value) custName.value = appState.userProfile.name;
  if (custPhone && !custPhone.value) custPhone.value = appState.userProfile.phone;
  if (custAddress && !custAddress.value) custAddress.value = appState.userProfile.address;
  if (custPincode && !custPincode.value) custPincode.value = appState.userProfile.pincode;

  const listContainer = document.getElementById('checkoutItemsList');
  listContainer.innerHTML = appState.cart.map(item => `
    <div class="flex justify-between items-center text-[11px] py-1 border-b border-[#f0f4f0] last:border-none">
      <div class="truncate max-w-[240px]">
        <span class="font-bold text-[#1b3826]">${item.quantity}x</span>
        <span>${item.nameEn}</span>
        ${item.variant ? `<span class="text-[#926017]">(${item.variant})</span>` : ''}
      </div>
      <span class="font-black text-[#1b3826]">₹${item.price * item.quantity}</span>
    </div>
  `).join('');

  document.getElementById('checkoutModal').classList.remove('hidden');
  document.getElementById('checkoutModal').classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.add('hidden');
  document.getElementById('checkoutModal').classList.remove('flex');
  document.body.style.overflow = '';
}

function handlePlaceOrder(event) {
  event.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const pincode = document.getElementById('custPincode').value.trim();
  const notes = document.getElementById('custNotes').value.trim();
  const payMethod = document.querySelector('input[name="payMethod"]:checked').value;

  const orderId = `RG-${Math.floor(1000 + Math.random() * 9000)}`;
  const { subtotal, deliveryFee, grandTotal } = getCartTotals();

  const orderData = {
    orderId,
    name,
    phone,
    address,
    pincode,
    notes,
    payMethod,
    status: "Order Placed",
    items: [...appState.cart],
    subtotal,
    deliveryFee,
    grandTotal,
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  };

  // Add to appState orders and persist
  appState.orders.unshift(orderData);
  saveOrdersToStorage();

  closeCheckoutModal();

  if (payMethod === 'whatsapp') {
    sendWhatsAppOrderMessage(orderData);
  }

  showOrderSuccess(orderData);
  clearCart();
}

function showOrderSuccess(order) {
  document.getElementById('successOrderId').textContent = `ORDER #${order.orderId}`;

  const detailsContainer = document.getElementById('successOrderDetails');
  detailsContainer.innerHTML = `
    <div class="border-b border-[#e3ebe4] pb-2">
      <div class="flex justify-between font-bold text-[#1b3826]">
        <span>Customer: ${order.name}</span>
        <span>${order.phone}</span>
      </div>
      <div class="text-[#5e6f64] text-[11px] mt-0.5">${order.address}, PIN: ${order.pincode}</div>
    </div>

    <div class="space-y-1.5 py-1.5">
      <span class="font-bold text-[#1b3826] block text-[11px]">Items Ordered:</span>
      ${order.items.map(i => `
        <div class="flex justify-between text-[#5e6f64]">
          <span>${i.quantity}x ${i.nameEn} ${i.variant ? `(${i.variant})` : ''}</span>
          <span class="font-black text-[#1b3826]">₹${i.price * i.quantity}</span>
        </div>
      `).join('')}
    </div>

    <div class="border-t border-[#e3ebe4] pt-2 flex justify-between font-black text-sm text-[#1b3826]">
      <span>Grand Total:</span>
      <span class="text-[#1b3826] text-base">₹${order.grandTotal}</span>
    </div>

    <div class="text-[11px] text-[#5e6f64]">
      <b>Status:</b> ${order.status} | <b>Payment:</b> ${order.payMethod.toUpperCase()} | <b>Date:</b> ${order.date}
    </div>
  `;

  document.getElementById('orderSuccessModal').classList.remove('hidden');
  document.getElementById('orderSuccessModal').classList.add('flex');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeSuccessModal() {
  document.getElementById('orderSuccessModal').classList.add('hidden');
  document.getElementById('orderSuccessModal').classList.remove('flex');
  document.body.style.overflow = '';
}

// ==========================================
// WHATSAPP INTEGRATION
// ==========================================
function sendWhatsAppOrderMessage(order) {
  let message = `🌱 *NEW ORDER - RAJAS GARDEN* 🌱\n`;
  message += `*Order ID:* ${order.orderId}\n`;
  message += `*Customer Name:* ${order.name}\n`;
  message += `*Phone Number:* ${order.phone}\n`;
  message += `*Delivery Address:* ${order.address}, PIN: ${order.pincode}\n`;
  if (order.notes) message += `*Special Notes:* ${order.notes}\n`;
  message += `\n📦 *ORDERED ITEMS:*\n`;

  order.items.forEach((item, index) => {
    message += `${index + 1}. ${item.nameEn} ${item.variant ? `[${item.variant}]` : ''} - ${item.quantity} qty = ₹${item.price * item.quantity}\n`;
  });

  message += `\n💰 *Subtotal:* ₹${order.subtotal}\n`;
  message += `🚚 *Delivery Fee:* ${order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}\n`;
  message += `💵 *TOTAL AMOUNT:* ₹${order.grandTotal}\n`;
  message += `💳 *Payment Method:* ${order.payMethod.toUpperCase()}\n\n`;
  message += `_Sent via Rajas Garden Online Portal_`;

  const waUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

function orderViaWhatsAppDirect() {
  if (appState.cart.length === 0) {
    showToast("Please add items to your cart first!");
    return;
  }
  openCheckoutModal();
  const radio = document.querySelector('input[name="payMethod"][value="whatsapp"]');
  if (radio) radio.checked = true;
}

function openWhatsAppDirect() {
  const text = `Hello Rajas Garden! I am interested in ordering plants, herbal soaps, and herbal hair oils. Please share catalog details.`;
  const url = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

function scrollToContact() {
  if (appState.currentView !== 'shop') {
    switchView('shop');
  }
  const el = document.getElementById('storeContactSection');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// UTILITY: TOAST NOTIFICATION
// ==========================================
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const msgEl = document.getElementById('toastMessage');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('flex', 'animate-plnts-toast');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex', 'animate-plnts-toast');
  }, 2800);
}

function setupEventListeners() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeEditProductModal();
      toggleCartDrawer(false);
      closeCheckoutModal();
      closeSuccessModal();
      closeStoreSettingsModal();
      closeAdminLoginModal();
    }
  });
}
