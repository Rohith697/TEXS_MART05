// ==========================================
// TEXSMART E-COMMERCE PRODUCTS CATALOG
// ==========================================

const products = [
    // --- Kids Section ---
    {
        id: 1,
        title: "Premium Kids Denim Jacket",
        category: "kids",
        subcategory: "wear",
        price: 39.99,
        rating: 4.8,
        reviewsCount: 42,
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
        description: "Classic denim jacket crafted from organic cotton. Designed with soft interior linings to keep your little ones warm and stylish during seasonal transitions.",
        specs: {
            "Material": "100% Organic Cotton",
            "Sizes Available": "2T, 3T, 4T, 5T",
            "Color": "Vintage Blue"
        }
    },
    {
        id: 2,
        title: "Organic Wooden Toy Car Set",
        category: "kids",
        subcategory: "toys",
        price: 24.99,
        rating: 4.9,
        reviewsCount: 88,
        image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=600&q=80",
        description: "A beautifully hand-carved toy car set using natural solid pine wood and eco-friendly organic paint. Develops motor skills and imaginative play.",
        specs: {
            "Material": "Reclaimed Pine Wood",
            "Age Range": "1.5 to 6 Years",
            "Safety": "Non-toxic, Certified Lead-free"
        }
    },
    {
        id: 3,
        title: "Kids Smart Explorer Watch",
        category: "kids",
        subcategory: "watches",
        price: 49.99,
        rating: 4.6,
        reviewsCount: 31,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
        description: "Help your child explore with confidence. Features a built-in mechanical compass, glowing dials, lightweight silicone strap, and 30m water resistance.",
        specs: {
            "Strap": "Aero-grade Hypoallergenic Silicone",
            "Water Resistance": "30 Meters (3 ATM)",
            "Battery Life": "Up to 2 years"
        }
    },
    {
        id: 4,
        title: "Kids Pastel Cotton Dungarees",
        category: "kids",
        subcategory: "wear",
        price: 29.99,
        rating: 4.7,
        reviewsCount: 56,
        image: "https://images.unsplash.com/photo-1622290319146-7b63df48a635?auto=format&fit=crop&w=600&q=80",
        description: "Soft, breathable pastel cotton dungarees. Sturdy metal button clasps make for easy adjustment as your child grows.",
        specs: {
            "Material": "98% Cotton, 2% Elastane",
            "Sizes Available": "12-18M, 18-24M, 2T",
            "Color": "Soft Ochre"
        }
    },

    // --- Home Decoration Section ---
    {
        id: 5,
        title: "800-Thread Count Egyptian Cotton Bed Sheet",
        category: "home-decor",
        subcategory: "bed-sheets",
        price: 89.99,
        rating: 4.9,
        reviewsCount: 112,
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80",
        description: "Experience absolute five-star luxury every night. Made from premium extra-long-staple Egyptian cotton for an exceptionally smooth, breathable, and cool feel.",
        specs: {
            "Material": "100% Egyptian Cotton",
            "Thread Count": "800",
            "Sizes": "Queen, King, Cal King"
        }
    },
    {
        id: 6,
        title: "Aesthetic Velvet Cushions (Set of 2)",
        category: "home-decor",
        subcategory: "pillows",
        price: 34.99,
        rating: 4.7,
        reviewsCount: 94,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80",
        description: "Elegant plush velvet pillow set with invisible zippers and premium down-alternative stuffing. Instantly refines your living room or bedroom aesthetics.",
        specs: {
            "Cover Material": "Ultra-soft Italian Velvet",
            "Insert": "Hypoallergenic Microfiber Poly-fill",
            "Dimensions": "18 x 18 inches"
        }
    },
    {
        id: 7,
        title: "Mid-Century Modern Plant Stand",
        category: "home-decor",
        subcategory: "stands",
        price: 45.00,
        rating: 4.8,
        reviewsCount: 47,
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
        description: "A gorgeous plant riser built from genuine sustainable oak wood. Features an adjustable width structure designed to hold medium to large terracotta pots.",
        specs: {
            "Material": "Solid Oak Wood",
            "Weight Capacity": "Up to 150 lbs",
            "Assembly": "Less than 2 minutes (tool included)"
        }
    },
    {
        id: 8,
        title: "Industrial Metal Geometric Display Stand",
        category: "home-decor",
        subcategory: "stands",
        price: 55.00,
        rating: 4.5,
        reviewsCount: 29,
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
        description: "Contemporary black matte wire stand for books, vases, or sculpture showcases. Blends beautifully with modern minimal home layouts.",
        specs: {
            "Material": "Rust-proof Coated Carbon Steel",
            "Finish": "Matte Black Powder Coat",
            "Dimensions": "12\" W x 12\" D x 30\" H"
        }
    },

    // --- Women Section ---
    {
        id: 9,
        title: "Handwoven Banarasi Silk Saree",
        category: "women",
        subcategory: "sarees",
        price: 149.99,
        rating: 4.9,
        reviewsCount: 154,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
        description: "A stunning masterpiece of heritage craftsmanship. Hand-loomed in Varanasi using pure silk yarns and adorned with fine zari border patterns.",
        specs: {
            "Fabric": "Pure Katan Silk",
            "Zari Type": "Tested Metallic Gold Zari",
            "Includes": "Matching unstitched blouse piece"
        }
    },
    {
        id: 10,
        title: "Emerald Pleated Georgette Party Dress",
        category: "women",
        subcategory: "dresses",
        price: 79.99,
        rating: 4.8,
        reviewsCount: 73,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        description: "Feel absolutely radiant. This flowing georgette dress features a sweetheart neckline, delicate flutter sleeves, and a beautifully pleated dynamic A-line skirt.",
        specs: {
            "Material": "Premium Breathable Georgette",
            "Lining": "Satin Lining throughout",
            "Care": "Dry clean recommended"
        }
    },
    {
        id: 11,
        title: "Classic Floral Linen Summer Dress",
        category: "women",
        subcategory: "dresses",
        price: 59.99,
        rating: 4.6,
        reviewsCount: 82,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
        description: "Perfect for warm afternoons and garden brunches. Styled with a vintage square neck, adjustable back-tie, and side slit detail.",
        specs: {
            "Material": "70% Linen, 30% Cotton Blend",
            "Fit": "True to size, elasticized back",
            "Pockets": "Two functional side pockets"
        }
    },
    {
        id: 12,
        title: "Royal Kanchipuram Silk Saree",
        category: "women",
        subcategory: "sarees",
        price: 189.99,
        rating: 4.9,
        reviewsCount: 65,
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
        description: "A luxury classic Kanchipuram saree featuring premium weaving craftsmanship and vibrant hues. Traditional borders highlight intricate temple motifs.",
        specs: {
            "Fabric": "100% Pure Mulberry Silk",
            "Weft": "Double-thread heavy body weave",
            "Origin": "Kanchipuram, Tamil Nadu"
        }
    },

    // --- Men Section ---
    {
        id: 13,
        title: "Premium Leather Chelsea Boots",
        category: "men",
        subcategory: "shoes",
        price: 120.00,
        rating: 4.8,
        reviewsCount: 119,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
        description: "Handcrafted Chelsea boots built from top-grain Italian leather. Specially treated water-resistant coating, robust pull tabs, and heavy-duty Goodyear welt.",
        specs: {
            "Upper Material": "Top-grain Italian Calfskin Leather",
            "Sole": "Cushioned crepe rubber",
            "Colors": "Tan, Midnight Black"
        }
    },
    {
        id: 14,
        title: "Aesthetic Double-Breasted Woolen Overcoat",
        category: "men",
        subcategory: "overcoats",
        price: 159.99,
        rating: 4.9,
        reviewsCount: 68,
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
        description: "Stay warm in premium outerwear. Designed in a timeless slim-fit silhouette, featuring high-grade wool blend fibers, notch lapels, and interior pockets.",
        specs: {
            "Fabric": "70% Wool, 30% Premium Polyester blend",
            "Lining": "Viscose silk lining",
            "Pockets": "2 flap pockets, 2 inner chest pockets"
        }
    },
    {
        id: 15,
        title: "Premium Cotton Oxford Button-Down",
        category: "men",
        subcategory: "premium-shirts",
        price: 49.99,
        rating: 4.7,
        reviewsCount: 204,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
        description: "The absolute standard of wardrobe essentials. Breathable and thick cotton weave, detailed double-stitching, and a neat button-down collar.",
        specs: {
            "Material": "100% Long-staple Combed Cotton",
            "Fit": "Tailored Modern Fit",
            "Style": "Chest patch pocket"
        }
    },
    {
        id: 16,
        title: "Relaxed Fit Retro Baggy Jeans",
        category: "men",
        subcategory: "jeans",
        price: 65.00,
        rating: 4.6,
        reviewsCount: 147,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
        description: "Inspired by late-90s vintage street aesthetic. Built from heavy-duty raw denim fabric designed to fade beautifully and uniquely over time.",
        specs: {
            "Material": "13.5 oz Ringspun Denim Cotton",
            "Fit": "Extra roomy thigh & baggy leg profile",
            "Pocket": "Classic 5-pocket configuration"
        }
    },
    {
        id: 17,
        title: "Oversized Streetwear Heavyweight Tee",
        category: "men",
        subcategory: "baggy-shirts",
        price: 35.00,
        rating: 4.5,
        reviewsCount: 92,
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80",
        description: "Premium oversized drop-shoulder t-shirt. Double-ribbed thick crewneck collar guarantees shape retention throughout several machine wash cycles.",
        specs: {
            "Material": "240 GSM Combed Heavyweight Cotton",
            "Fit": "Relaxed dropped shoulder",
            "Style": "Monochrome minimal look"
        }
    },
    {
        id: 18,
        title: "Premium Lightweight Chino Pants",
        category: "men",
        subcategory: "premium-pants",
        price: 59.99,
        rating: 4.8,
        reviewsCount: 133,
        image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=600&q=80",
        description: "Versatile, smart chinos featuring a comfort waistband. Crafted with lightweight stretch cotton fabric to support modern daily activity.",
        specs: {
            "Material": "97% Cotton, 3% Lycra Spandex",
            "Finish": "Pre-washed for micro-soft texture",
            "Pocket": "Discreet zippered secure pocket"
        }
    },
    {
        id: 19,
        title: "Comfort Full-Grain Leather Sandals",
        category: "men",
        subcategory: "shoes",
        price: 45.00,
        rating: 4.6,
        reviewsCount: 52,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
        description: "Perfect for warm-weather adventures. Premium oiled full-grain leather straps combined with a shock-absorbing orthopedic cork-bed contour.",
        specs: {
            "Strap": "Oiled Full-Grain Cowhide",
            "Footbed": "Natural Cork and Suede lined",
            "Buckle": "Rustproof brass buckles"
        }
    },
    {
        id: 20,
        title: "Premium Shearling Suede Slippers",
        category: "men",
        subcategory: "shoes",
        price: 39.99,
        rating: 4.7,
        reviewsCount: 78,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80",
        description: "Experience absolute indoor comfort. Crafted with genuine cow suede and lined with dense, premium shearling wool. Built with hard rubber outsoles.",
        specs: {
            "Upper": "100% Genuine Suede",
            "Lining": "Aero-grade dense Australian Shearling",
            "Outsole": "Non-slip lightweight EVA rubber"
        }
    }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================

let cart = JSON.parse(localStorage.getItem('texsmart_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let currentSort = 'default';
let discountApplied = false;
const promoCode = 'TEXSMART20';

// ==========================================
// DOM SELECTORS
// ==========================================

const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const priceSort = document.getElementById('priceSort');
const tabButtons = document.querySelectorAll('.tab-btn');
const navLinks = document.querySelectorAll('.nav-link');
const footerLinks = document.querySelectorAll('.footer-link-item');
const logoLink = document.getElementById('logoLink');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadgeCount = document.getElementById('cartBadgeCount');
const cartCountTitle = document.getElementById('cartCountTitle');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDiscount = document.getElementById('cartDiscount');
const discountRow = document.getElementById('discountRow');
const cartTotal = document.getElementById('cartTotal');
const promoInput = document.getElementById('promoInput');
const promoBtn = document.getElementById('promoBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const detailsModal = document.getElementById('detailsModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalContentGrid = document.getElementById('modalContentGrid');
const mainHeader = document.querySelector('.main-header');

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// ==========================================
// RENDER PRODUCT CATALOG
// ==========================================

function renderProducts() {
    // Filter Products
    let filtered = products.filter(product => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    // Sort Products
    if (currentSort === 'low-to-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'high-to-low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'popular') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Populate Grid
    productsGrid.innerHTML = '';
    resultsCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-face-frown"></i>
                <h3>No products found</h3>
                <p>Try searching for another keyword or browse another section.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-category', product.category);
        card.setAttribute('data-id', product.id);

        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <div class="product-card-overlay">
                    <button class="overlay-btn view-details" title="Quick View">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button class="overlay-btn add-to-cart-overlay" title="Add to Cart">
                        <i class="fa-solid fa-bag-shopping"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')} / ${product.subcategory}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    ${getStarsHTML(product.rating)}
                    <span>(${product.reviewsCount})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="card-add-cart-btn">
                        <i class="fa-solid fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;

        // Attach action handlers specifically to avoid direct inline triggers
        card.querySelector('.view-details').addEventListener('click', () => openQuickView(product.id));
        card.querySelector('.add-to-cart-overlay').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });
        card.querySelector('.card-add-cart-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });

        productsGrid.appendChild(card);
    });
}

function getStarsHTML(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 1; i <= 5; i++) {
        if (i <= full) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else if (i === full + 1 && half) {
            stars += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}

// ==========================================
// CATEGORY FILTER & TAB SWITCHING
// ==========================================

function handleCategoryChange(category) {
    activeCategory = category;
    
    // Update navigation tabs
    tabButtons.forEach(btn => {
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update navbar active classes
    navLinks.forEach(link => {
        if (link.getAttribute('data-target') === category) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    renderProducts();
}

// ==========================================
// EVENT LISTENERS CONFIG
// ==========================================

function setupEventListeners() {
    // Scroll event for sticky header shadow
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    // Tab buttons filter clicking
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-category');
            handleCategoryChange(cat);
        });
    });

    // Navbar link clicking
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const target = link.getAttribute('data-target');
            if (target) {
                // If targeting home/all, do scroll or update
                handleCategoryChange(target);
            }
        });
    });

    // Logo click home trigger
    logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        handleCategoryChange('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Footer links clicking
    footerLinks.forEach(link => {
        link.addEventListener('click', () => {
            const cat = link.getAttribute('data-target');
            if (cat) handleCategoryChange(cat);
        });
    });

    // Hero buttons scroll/filter target
    document.querySelectorAll('.hero-actions-container a, .btn-secondary').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetCat = anchor.getAttribute('data-scroll-target');
            if (targetCat) {
                e.preventDefault();
                handleCategoryChange(targetCat);
                document.getElementById('products-showcase').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Sort Dropdown selection
    priceSort.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Theme toggler (Light / Dark)
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Cart Drawer actions
    cartOpenBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Promo Code Apply
    promoBtn.addEventListener('click', applyPromoCode);
    promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') applyPromoCode();
    });

    // Checkout Simulation
    checkoutBtn.addEventListener('click', handleCheckout);

    // Modal Details overlay close
    modalCloseBtn.addEventListener('click', closeQuickView);
    modalOverlay.addEventListener('click', closeQuickView);

    // Close overlays with Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeQuickView();
        }
    });
}

// ==========================================
// THEME SWITCHING LOGIC
// ==========================================

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode', !isDark);
    
    // Change theme button icon
    const icon = themeToggleBtn.querySelector('i');
    if (isDark) {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// ==========================================
// E-COMMERCE CART FUNCTIONALITY
// ==========================================

function openCart() {
    cartDrawer.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock main scroll
}

function closeCart() {
    cartDrawer.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            category: product.category,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    
    // Toast alert or brief micro-interaction
    triggerCartNotification(product.title);
}

function updateCartUI() {
    // Update Badges
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadgeCount.textContent = totalQty;
    cartCountTitle.textContent = totalQty;

    // Render Items
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';
        itemRow.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-category">${item.category.replace('-', ' ')}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button class="qty-btn dec-qty"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-number">${item.quantity}</span>
                        <button class="qty-btn inc-qty"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <button class="remove-item-btn"><i class="fa-solid fa-trash-can"></i> Remove</button>
                </div>
            </div>
        `;

        // Hook actions
        itemRow.querySelector('.dec-qty').addEventListener('click', () => changeQuantity(item.id, -1));
        itemRow.querySelector('.inc-qty').addEventListener('click', () => changeQuantity(item.id, 1));
        itemRow.querySelector('.remove-item-btn').addEventListener('click', () => removeCartItem(item.id));

        cartItemsContainer.appendChild(itemRow);
    });

    // Calculate Prices
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

    let finalTotal = subtotal;
    if (discountApplied) {
        const discountVal = subtotal * 0.20;
        cartDiscount.textContent = `-$${discountVal.toFixed(2)}`;
        discountRow.style.display = 'flex';
        finalTotal = subtotal - discountVal;
    } else {
        discountRow.style.display = 'none';
    }

    // Free shipping threshold
    if (finalTotal > 0 && finalTotal < 75) {
        cartShipping.textContent = '$5.99';
        finalTotal += 5.99;
    } else {
        cartShipping.textContent = cart.length === 0 ? '$0.00' : 'FREE';
    }

    cartTotal.textContent = `$${finalTotal.toFixed(2)}`;
}

function changeQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) {
        removeCartItem(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function removeCartItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('texsmart_cart', JSON.stringify(cart));
}

function applyPromoCode() {
    const val = promoInput.value.trim().toUpperCase();
    if (val === promoCode) {
        if (discountApplied) {
            alert('Discount already applied!');
            return;
        }
        discountApplied = true;
        updateCartUI();
        alert('Success! 20% discount applied to your order.');
        promoInput.value = '';
    } else {
        alert('Invalid promo code. Try "TEXSMART20"');
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Your shopping bag is empty.');
        return;
    }
    
    alert(`🎉 Purchase Successful! Thank you for shopping with Texsmart.\nTotal Paid: ${cartTotal.textContent}`);
    cart = [];
    discountApplied = false;
    saveCart();
    updateCartUI();
    closeCart();
}

function triggerCartNotification(productTitle) {
    // Dynamic overlay notice top-right
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <div>
            <strong>Added to Bag!</strong>
            <p>${productTitle.substring(0, 24)}${productTitle.length > 24 ? '...' : ''}</p>
        </div>
    `;
    
    // Basic selector style inject for notifications dynamically
    if (!document.getElementById('notify-style')) {
        const style = document.createElement('style');
        style.id = 'notify-style';
        style.innerHTML = `
            .cart-notification {
                position: fixed;
                bottom: 24px;
                left: 24px;
                background-color: var(--bg-card);
                color: var(--text-primary);
                padding: 12px 18px;
                border-radius: var(--radius-md);
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-lg);
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 500;
                transform: translateY(100px);
                opacity: 0;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            .cart-notification.active {
                transform: translateY(0);
                opacity: 1;
            }
            .cart-notification i {
                color: var(--success);
                font-size: 1.5rem;
            }
            .cart-notification div p {
                font-size: 0.75rem;
                color: var(--text-muted);
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('active'), 10);

    setTimeout(() => {
        notification.classList.remove('active');
        setTimeout(() => notification.remove(), 400);
    }, 2800);
}

// ==========================================
// QUICK VIEW MODAL DYNAMICS
// ==========================================

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let specsHTML = '';
    for (const [key, value] of Object.entries(product.specs)) {
        specsHTML += `<span><strong>${key}:</strong> ${value}</span>`;
    }

    modalContentGrid.innerHTML = `
        <div class="modal-img-col">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-info-col">
            <span class="modal-tag" style="background-color: ${getTagBgColor(product.category)}">${product.category}</span>
            <h2>${product.title}</h2>
            <div class="product-rating" style="margin-bottom: var(--space-sm)">
                ${getStarsHTML(product.rating)}
                <span>(${product.reviewsCount} customer reviews)</span>
            </div>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <p class="modal-desc">${product.description}</p>
            <div class="modal-meta-specs">
                ${specsHTML}
            </div>
            <div class="modal-action-row">
                <button class="btn btn-primary modal-add-btn" style="flex-grow: 1;">
                    <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                </button>
            </div>
        </div>
    `;

    // Hook modal action
    modalContentGrid.querySelector('.modal-add-btn').addEventListener('click', () => {
        addToCart(product.id);
        closeQuickView();
        openCart();
    });

    detailsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function getTagBgColor(cat) {
    if (cat === 'kids') return '#6366f1';
    if (cat === 'home-decor') return '#10b981';
    if (cat === 'women') return '#ec4899';
    return '#3b82f6';
}

function closeQuickView() {
    detailsModal.classList.remove('active');
    // Keep body overflow locked if cart is open
    if (!cartDrawer.classList.contains('active')) {
        document.body.style.overflow = '';
    }
}
