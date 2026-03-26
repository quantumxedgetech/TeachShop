// ============================================================
// PRODUCT DATABASE — 25 products with ratings and badges
// ============================================================
const products = [
    // Laptops
    { id: 1,  name: "ASUS ZenBook Pro 15", category: "laptops",      price: 1499, rating: 4.8, reviews: 312, badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
      desc: "Ultra-thin 15.6\" with 4K OLED display, Intel i9, 32GB RAM." },
    { id: 2,  name: "Apple MacBook Air M2", category: "laptops",     price: 1199, rating: 4.9, reviews: 876, badge: "Top Rated",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
      desc: "Featherlight design, Apple Silicon M2 chip, 18-hr battery." },
    { id: 3,  name: "Lenovo Legion 5 Pro", category: "laptops",      price: 1299, rating: 4.7, reviews: 243, badge: null,
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80",
      desc: "RTX 3060 GPU, AMD Ryzen 9, 165Hz QHD display." },
    { id: 4,  name: "Dell XPS 13 Plus",    category: "laptops",      price: 1099, rating: 4.6, reviews: 189, badge: null,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80",
      desc: "Compact powerhouse with InfinityEdge touch display." },
    { id: 5,  name: "Microsoft Surface 5", category: "laptops",      price:  999, rating: 4.5, reviews: 134, badge: "New",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80",
      desc: "Sleek Windows 11 convertible with PixelSense touchscreen." },

    // Phones
    { id: 6,  name: "iPhone 15 Pro Max",   category: "phones",       price:  999, rating: 4.9, reviews: 1240, badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80",
      desc: "Titanium frame, A17 Pro chip, 48MP ProRAW camera." },
    { id: 7,  name: "Samsung Galaxy S24 Ultra", category: "phones",  price: 1199, rating: 4.8, reviews: 965, badge: "Top Rated",
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
      desc: "Built-in S Pen, 200MP camera, 5000mAh battery." },
    { id: 8,  name: "Google Pixel 8 Pro",  category: "phones",       price:  899, rating: 4.7, reviews: 543, badge: null,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
      desc: "Google Tensor G3, best-in-class AI photography." },
    { id: 9,  name: "OnePlus 12",          category: "phones",       price:  799, rating: 4.6, reviews: 321, badge: null,
      image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
      desc: "Snapdragon 8 Gen 3, 100W charging, Hasselblad camera." },
    { id: 10, name: "Nothing Phone 2a",    category: "phones",       price:  399, rating: 4.5, reviews: 210, badge: "New",
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&q=80",
      desc: "Unique Glyph Interface, clean Nothing OS experience." },

    // Gaming
    { id: 11, name: "PlayStation 5 Slim",  category: "gaming",       price:  449, rating: 4.9, reviews: 2100, badge: "Hot",
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80",
      desc: "Next-gen console, 4K gaming at 120fps, DualSense haptics." },
    { id: 12, name: "Xbox Series X",       category: "gaming",       price:  499, rating: 4.8, reviews: 1543, badge: null,
      image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=600&q=80",
      desc: "12 teraflops GPU, Game Pass included, 1TB SSD." },
    { id: 13, name: "Nintendo Switch OLED",category: "gaming",       price:  349, rating: 4.7, reviews: 987, badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=600&q=80",
      desc: "7\" vivid OLED screen, play anywhere anytime." },
    { id: 14, name: "Steam Deck OLED",     category: "gaming",       price:  549, rating: 4.8, reviews: 654, badge: "New",
      image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=80",
      desc: "Brilliant 7.4\" HDR OLED, PC gaming on the go." },
    { id: 15, name: "Meta Quest 3",        category: "gaming",       price:  499, rating: 4.6, reviews: 432, badge: null,
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&q=80",
      desc: "Mixed reality headset, breakthrough pancake lenses." },

    // Audio
    { id: 16, name: "AirPods Pro 2nd Gen", category: "audio",        price:  249, rating: 4.8, reviews: 1890, badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",
      desc: "Adaptive Transparency, H2 chip, spatial audio." },
    { id: 17, name: "Sony WH-1000XM5",    category: "audio",         price:  349, rating: 4.9, reviews: 2340, badge: "Top Rated",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80",
      desc: "Industry-best ANC, 30-hour battery, HD sound." },
    { id: 18, name: "Bose QC Earbuds II", category: "audio",         price:  299, rating: 4.7, reviews: 765, badge: null,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80",
      desc: "Personalized ANC, CustomTune technology." },
    { id: 19, name: "Sennheiser Momentum 4", category: "audio",      price:  379, rating: 4.8, reviews: 543, badge: null,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
      desc: "Audiophile-grade sound, 60-hour battery life." },
    { id: 20, name: "Beats Studio Pro",   category: "audio",         price:  349, rating: 4.6, reviews: 432, badge: null,
      image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80",
      desc: "USB-C, Personalized Spatial Audio, ANC." },

    // Accessories
    { id: 21, name: "Apple Watch Series 9", category: "accessories", price:  399, rating: 4.8, reviews: 1230, badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80",
      desc: "S9 chip, Double Tap gesture, carbon neutral." },
    { id: 22, name: "Logitech MX Master 3S", category: "accessories",price:   99, rating: 4.9, reviews: 876, badge: "Top Rated",
      image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80",
      desc: "Quiet clicks, MagSpeed wheel, 70-day battery." },
    { id: 23, name: "Keychron Q1 Pro",    category: "accessories",   price:  199, rating: 4.7, reviews: 432, badge: null,
      image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80",
      desc: "Wireless QMK mechanical, aluminum build." },
    { id: 24, name: "Anker 737 Power Bank", category: "accessories", price:  149, rating: 4.6, reviews: 321, badge: null,
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
      desc: "24,000mAh, 140W PD charging, LED display." },
    { id: 25, name: "Samsung T7 Shield 2TB", category: "accessories",price:  159, rating: 4.7, reviews: 298, badge: null,
      image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
      desc: "IP65 drop/dust resistant, 1050MB/s read speed." },
    { id: 26, name: "Razer DeathAdder V3",  category: "accessories", price:   69, rating: 4.8, reviews: 543, badge: "New",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
      desc: "Focus Pro 30K sensor, ultra-lightweight 59g." },
    { id: 27, name: "Samsung 49\" Odyssey G9", category: "accessories", price: 1199, rating: 4.7, reviews: 210, badge: "Hot",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80",
      desc: "Dual QHD curved gaming monitor, 240Hz." },
];

// ============================================================
// STATE
// ============================================================
let cart = [];
let currentCategory = 'all';
let currentSearch    = '';
let currentMaxPrice  = 3000;
let currentSort      = 'default';
let orderCounter     = Math.floor(Math.random() * 90000) + 10000;

// ============================================================
// DOM REFS
// ============================================================
const productGrid        = document.getElementById('product-grid');
const categoryPills      = document.querySelectorAll('.pill');
const searchInput        = document.getElementById('search-input');
const priceRange         = document.getElementById('price-range');
const priceDisplay       = document.getElementById('price-display');
const sortSelect         = document.getElementById('sort-select');
const resultsCount       = document.getElementById('results-count');
const clearFiltersBtn    = document.getElementById('clear-filters');

const sidebar            = document.getElementById('sidebar');
const overlay            = document.getElementById('overlay');
const cartCount          = document.getElementById('cart-count');
const cartItemsEl        = document.getElementById('cart-items');
const cartTotalPrice     = document.getElementById('cart-total-price');
const cartGrandTotal     = document.getElementById('cart-grand-total');
const sidebarTitle       = document.getElementById('sidebar-title');

const cartView           = document.getElementById('cart-view');
const checkoutView       = document.getElementById('checkout-view');
const successView        = document.getElementById('success-view');
const checkoutBtn        = document.getElementById('checkout-btn');
const checkoutForm       = document.getElementById('checkout-form');
const backToCartBtn      = document.getElementById('back-to-cart');
const paymentOptions     = document.querySelectorAll('.payment-option');
const cardDetails        = document.getElementById('card-details');

const toast              = document.getElementById('toast');
const toastMsg           = document.getElementById('toast-msg');

// ============================================================
// INIT
// ============================================================
function init() {
    renderProducts();
    setupEventListeners();
}

// ============================================================
// PRODUCTS RENDERING
// ============================================================
function getFilteredSortedProducts() {
    let list = products.filter(p => {
        const matchCat    = currentCategory === 'all' || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                            p.desc.toLowerCase().includes(currentSearch.toLowerCase());
        const matchPrice  = p.price <= currentMaxPrice;
        return matchCat && matchSearch && matchPrice;
    });

    switch (currentSort) {
        case 'price-asc':    list.sort((a,b) => a.price - b.price);     break;
        case 'price-desc':   list.sort((a,b) => b.price - a.price);     break;
        case 'name-asc':     list.sort((a,b) => a.name.localeCompare(b.name)); break;
        case 'name-desc':    list.sort((a,b) => b.name.localeCompare(a.name)); break;
        case 'rating-desc':  list.sort((a,b) => b.rating - a.rating);   break;
        default: break;
    }
    return list;
}

function renderProducts() {
    productGrid.innerHTML = '';
    const list = getFilteredSortedProducts();

    resultsCount.textContent = `Showing ${list.length} product${list.length !== 1 ? 's' : ''}`;

    if (list.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:4rem; color:var(--text-dim);">
                <i class="fas fa-search" style="font-size:3rem; opacity:0.3; margin-bottom:1rem; display:block;"></i>
                <p style="font-size:1.1rem;">No products found. Try adjusting your filters.</p>
            </div>`;
        return;
    }

    list.forEach((p, i) => {
        const stars = renderStars(p.rating);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${i * 0.05}s`;
        card.innerHTML = `
            <div class="product-image-wrap">
                <img
                    src="${p.image}"
                    alt="${p.name}"
                    class="product-image"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x400/0f1018/00f2fe?text=${encodeURIComponent(p.name)}'">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            </div>
            <div class="product-body">
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
                </div>
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="product-footer">
                    <span class="price">$${p.price.toLocaleString()}</span>
                    <span class="product-rating-small"><i class="fas fa-star" style="color:#fbc531"></i> ${p.rating}</span>
                </div>
                <button class="atc-btn" id="atc-${p.id}" onclick="addToCart(${p.id})" aria-label="Add ${p.name} to cart">
                    <i class="fas fa-shopping-cart"></i>
                    <span>Add to Cart</span>
                </button>
            </div>`;
        productGrid.appendChild(card);
        // Trigger fade-in animation
        setTimeout(() => card.classList.add('fade-in'), i * 40);
    });
}

function renderStars(rating) {
    const full  = Math.floor(rating);
    const half  = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ============================================================
// EVENTS
// ============================================================
function setupEventListeners() {
    // Category pills
    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            categoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentCategory = pill.dataset.category;
            renderProducts();
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search
    searchInput.addEventListener('input', e => {
        currentSearch = e.target.value;
        renderProducts();
    });

    // Price slider
    priceRange.addEventListener('input', e => {
        currentMaxPrice = +e.target.value;
        priceDisplay.textContent = currentMaxPrice.toLocaleString();
        renderProducts();
    });

    // Sort
    sortSelect.addEventListener('change', e => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Clear filters
    clearFiltersBtn.addEventListener('click', () => {
        currentCategory = 'all';
        currentSearch   = '';
        currentMaxPrice = 3000;
        currentSort     = 'default';
        searchInput.value  = '';
        priceRange.value   = 3000;
        priceDisplay.textContent = '3000';
        sortSelect.value   = 'default';
        categoryPills.forEach(p => p.classList.remove('active'));
        categoryPills[0].classList.add('active');
        renderProducts();
    });

    // Open/Close sidebar
    document.getElementById('open-cart').addEventListener('click', openSidebar);
    document.getElementById('close-cart').addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    // Checkout btn
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) { showToast('Your cart is empty!', true); return; }
        showView('checkout');
    });

    // Back to cart
    backToCartBtn.addEventListener('click', () => showView('cart'));

    // Payment toggle
    paymentOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            paymentOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            if (opt.dataset.method === 'card') {
                cardDetails.style.display = 'block';
                cardDetails.querySelectorAll('input').forEach(i => i.setAttribute('required', 'true'));
            } else {
                cardDetails.style.display = 'none';
                cardDetails.querySelectorAll('input').forEach(i => { i.removeAttribute('required'); i.value = ''; });
            }
        });
    });

    // Card number formatting
    document.getElementById('card-num').addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').substring(0, 16);
        e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
    });

    // Expiry formatting
    document.getElementById('card-exp').addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (v.length >= 3) v = v.substring(0,2) + '/' + v.substring(2);
        e.target.value = v;
    });

    // Checkout submit
    checkoutForm.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateForm()) return;
        document.getElementById('order-number').textContent = 'TH' + orderCounter++;
        showView('success');
        cart = [];
        updateCartUI();
    });
}

// ============================================================
// CART
// ============================================================
window.addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    openSidebar();
    showToast(`${product.name} added to cart!`);
};

window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
};

window.changeQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
    updateCartUI();
};

function updateCartUI() {
    const totalQty   = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

    cartCount.textContent = totalQty;
    cartTotalPrice.textContent     = `$${totalPrice.toFixed(2)}`;
    cartGrandTotal.textContent     = `$${totalPrice.toFixed(2)}`;
    document.querySelector('.final-price').textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag empty-icon"></i>
                <p>Your cart is empty.</p>
                <a href="#shop" class="btn btn-primary btn-sm" onclick="closeSidebar()">Start Shopping</a>
            </div>`;
        return;
    }

    cartItemsEl.innerHTML = '';
    cart.forEach(item => {
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img"
                 onerror="this.src='https://placehold.co/68x68/0f1018/00f2fe?text=IMG'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>`;
        cartItemsEl.appendChild(el);
    });
}

// ============================================================
// SIDEBAR VIEWS
// ============================================================
function showView(view) {
    cartView.style.display     = 'none';
    checkoutView.style.display = 'none';
    successView.style.display  = 'none';

    if (view === 'cart') {
        cartView.style.display = 'flex';
        cartView.style.flexDirection = 'column';
        sidebarTitle.textContent = 'Your Cart';
    } else if (view === 'checkout') {
        checkoutView.style.display = 'flex';
        checkoutView.style.flexDirection = 'column';
        sidebarTitle.textContent = 'Checkout';
    } else if (view === 'success') {
        successView.style.display = 'flex';
        successView.style.flexDirection = 'column';
        sidebarTitle.textContent = 'Order Complete';
    }
}

function openSidebar() {
    sidebar.classList.add('open');
    overlay.style.display = 'block';
    setTimeout(() => overlay.style.opacity = '1', 10);
    showView('cart');
}

window.closeSidebar = () => {
    sidebar.classList.remove('open');
    overlay.style.opacity = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 300);
};

window.continueShoppingReset = () => {
    checkoutForm.reset();
    cardDetails.style.display = 'none';
    paymentOptions.forEach(o => o.classList.remove('selected'));
    paymentOptions[0].classList.add('selected');
    closeSidebar();
};

// ============================================================
// TOAST
// ============================================================
let toastTimer;
function showToast(msg, isError = false) {
    toastMsg.textContent = msg;
    toast.style.background = isError
        ? 'linear-gradient(135deg, #ff4757, #ff6b81)'
        : 'linear-gradient(135deg, var(--primary), var(--secondary))';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================
// FORM VALIDATION
// ============================================================
function validateForm() {
    const fields = checkoutForm.querySelectorAll('input[required]');
    let valid = true;
    fields.forEach(f => {
        f.classList.remove('error');
        if (!f.value.trim()) { f.classList.add('error'); valid = false; }
    });
    if (!valid) showToast('Please fill in all required fields.', true);
    return valid;
}

// ============================================================
// MOBILE MENU
// ============================================================
window.toggleMenu = () => {
    const links = document.getElementById('nav-links');
    const burger = document.getElementById('hamburger');
    links.classList.toggle('open');
    burger.classList.toggle('open');
};

window.closeMenu = () => {
    document.getElementById('nav-links').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
};

// ============================================================
// CATEGORY SHORT-LINK FROM HERO / FOOTER
// ============================================================
window.filterByCategory = (cat) => {
    currentCategory = cat;
    categoryPills.forEach(p => {
        p.classList.toggle('active', p.dataset.category === cat);
    });
    renderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
};

window.scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// ============================================================
// FOOTER CONTACT FORM
// ============================================================
window.sendFooterMessage = (e) => {
    e.preventDefault();
    const name    = document.getElementById('fc-name').value.trim();
    const email   = document.getElementById('fc-email').value.trim();
    const subject = document.getElementById('fc-subject').value.trim();
    const message = document.getElementById('fc-message').value.trim();
    if (!name || !email || !message) {
        showToast('Please fill in all required fields.', true);
        return;
    }
    showToast(`Thanks ${name}! Your message has been sent ✓`);
    document.getElementById('footer-contact-form').reset();
};

// ============================================================
// START
// ============================================================
init();
