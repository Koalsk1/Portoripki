// ===== Products Data =====
const products = [
    {
        id: 1,
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        category: "fiksi",
        price: 75000,
        description: "Novel inspiratif tentang perjuangan anak-anak di Belitung yang penuh semangat dan harapan.",
        badge: "Bestseller"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        category: "self-help",
        price: 125000,
        description: "Panduan praktis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk.",
        badge: "New"
    },
    {
        id: 3,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "teknologi",
        price: 180000,
        description: "Buku wajib untuk programmer yang ingin menulis kode yang bersih dan mudah dipelihara.",
        badge: null
    },
    {
        id: 4,
        title: "Bumi Manusia",
        author: "Pramoedya Ananta Toer",
        category: "fiksi",
        price: 95000,
        description: "Karya sastra klasik Indonesia yang menggambarkan perjuangan melawan kolonialisme.",
        badge: "Classic"
    },
    {
        id: 5,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "bisnis",
        price: 110000,
        description: "Pelajaran tentang keuangan dan investasi dari perspektif yang berbeda.",
        badge: "Bestseller"
    },
    {
        id: 6,
        title: "The Lean Startup",
        author: "Eric Ries",
        category: "bisnis",
        price: 135000,
        description: "Metodologi untuk membangun startup yang sukses dengan pendekatan yang efisien.",
        badge: null
    },
    {
        id: 7,
        title: "Matematika Dasar",
        author: "Prof. Dr. Ahmad",
        category: "pendidikan",
        price: 85000,
        description: "Buku pelajaran matematika untuk tingkat dasar dengan penjelasan yang mudah dipahami.",
        badge: null
    },
    {
        id: 8,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "non-fiksi",
        price: 145000,
        description: "Sejarah singkat umat manusia dari zaman batu hingga peradaban modern.",
        badge: "Bestseller"
    },
    {
        id: 9,
        title: "You Do You",
        author: "Fellexandro Ruby",
        category: "self-help",
        price: 98000,
        description: "Panduan untuk menjadi versi terbaik dari diri sendiri.",
        badge: null
    },
    {
        id: 10,
        title: "JavaScript: The Definitive Guide",
        author: "David Flanagan",
        category: "teknologi",
        price: 220000,
        description: "Panduan lengkap untuk mempelajari JavaScript dari dasar hingga advanced.",
        badge: "New"
    },
    {
        id: 11,
        title: "Sejarah Indonesia Modern",
        author: "M.C. Ricklefs",
        category: "non-fiksi",
        price: 165000,
        description: "Pembahasan mendalam tentang sejarah Indonesia dari masa kolonial hingga reformasi.",
        badge: null
    },
    {
        id: 12,
        title: "Fisika untuk SMA",
        author: "Dr. Surya",
        category: "pendidikan",
        price: 92000,
        description: "Buku pelajaran fisika SMA dengan contoh soal dan pembahasan lengkap.",
        badge: null
    }
];

// ===== Cart Management =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

if (navLinks.length > 0 && hamburger && navMenu) {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== Search Toggle =====
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');

if (searchToggle && searchBar && searchInput) {
    searchToggle.addEventListener('click', () => {
        searchBar.classList.toggle('active');
        if (searchBar.classList.contains('active')) {
            searchInput.focus();
        }
    });

    searchInput.addEventListener('input', (e) => {
        filterProducts(e.target.value);
    });
}

// ===== Display Products =====
function displayProducts(productsToShow = products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 4rem; color: var(--text-secondary); opacity: 0.3; margin-bottom: 1rem;"></i>
                <p style="color: var(--text-secondary); font-size: 1.25rem;">Tidak ada buku yang ditemukan</p>
            </div>
        `;
        return;
    }

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        productCard.innerHTML = `
            <div class="product-image">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <i class="fas fa-book"></i>
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-author">oleh ${product.author}</p>
                <div class="product-footer">
                    <div class="product-price">Rp ${formatPrice(product.price)}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productCard.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart')) {
                showProductModal(product);
            }
        });
        productsGrid.appendChild(productCard);
    });
}

function getCategoryName(category) {
    const categories = {
        'fiksi': 'Fiksi',
        'non-fiksi': 'Non-Fiksi',
        'pendidikan': 'Pendidikan',
        'bisnis': 'Bisnis',
        'teknologi': 'Teknologi',
        'self-help': 'Pengembangan Diri'
    };
    return categories[category] || category;
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// ===== Product Filter =====
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        filterProductsByCategory(filterValue);
    });
});

function filterProductsByCategory(category) {
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function filterProducts(searchTerm) {
    const term = searchTerm.toLowerCase();
    const filtered = products.filter(p => 
        p.title.toLowerCase().includes(term) ||
        p.author.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
    displayProducts(filtered);
}

// ===== Category Cards =====
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
                btn.click();
            }
        });
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${product.title} ditambahkan ke keranjang!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Item dihapus dari keranjang', 'success');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        updateCart();
    }
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
    updateCartTotal();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'flex';
    }
}

function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Keranjang Anda kosong</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas fa-book"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-author">oleh ${item.author}</div>
                <div class="cart-item-price">Rp ${formatPrice(item.price)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Rp ${formatPrice(total)}`;
}

// ===== Cart Sidebar =====
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');

if (cartIcon && cartSidebar && cartOverlay) {
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (cartClose) cartClose.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Product Modal =====
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');

function showProductModal(product) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="modal-image">
            <i class="fas fa-book"></i>
        </div>
        <div class="modal-info">
            <h2>${product.title}</h2>
            <p class="product-author">oleh ${product.author}</p>
            <div class="product-price">Rp ${formatPrice(product.price)}</div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">
                    <span>Tambah ke Keranjang</span>
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `;
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

modalClose.addEventListener('click', closeModal);
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
        closeModal();
    }
});

function closeModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Checkout =====
const checkoutBtn = document.getElementById('checkoutBtn');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Keranjang Anda kosong!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.title} (${item.quantity}x)`).join('\n');
    
    const message = `Terima kasih atas pembelian Anda!\n\n` +
                   `Total: Rp ${formatPrice(total)}\n\n` +
                   `Item yang dibeli:\n${items}\n\n` +
                   `Pesanan Anda sedang diproses.`;

    alert(message);
    
    // Clear cart
    cart = [];
    updateCart();
    closeCart();
    showNotification('Pesanan berhasil!', 'success');
});

// ===== Notification =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Back to Top =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Initialize =====
window.addEventListener('load', () => {
    displayProducts();
    updateCart();
    setActiveNavLink();
});

