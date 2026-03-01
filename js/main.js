/**
 * Glow Skincare - Main JavaScript
 * Glassmorphism E-commerce Site
 */

// ========================================
// Product Data
// ========================================

const products = [
    {
        id: 1,
        name: "سيروم Vitamin C",
        nameEn: "Vitamin C Serum",
        category: "سيروم",
        description: "تركيبة مركزة لتفتيح البشرة وإشراقها",
        price: 280,
        oldPrice: 350,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=300&fit=crop",
        rating: 5,
        reviews: 125,
        badge: "sale",
        badgeText: "خصم 20%"
    },
    {
        id: 2,
        name: "مرطب Aloe Vera",
        nameEn: "Aloe Vera Moisturizer",
        category: "مرطب",
        description: "ترطيب عميق ومهدئ للبشرة",
        price: 199,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=300&h=300&fit=crop",
        rating: 5,
        reviews: 89,
        badge: "new",
        badgeText: "جديد"
    },
    {
        id: 3,
        name: "غسول Retinol",
        nameEn: "Retinol Cleanser",
        category: "غسول",
        description: "تنظيف عميق مع مكافحة التجاعيد",
        price: 245,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop",
        rating: 4,
        reviews: 67,
        badge: null,
        badgeText: null
    },
    {
        id: 4,
        name: "Collagen Mask Sheet",
        nameEn: "Collagen Mask Sheet",
        category: "قناع",
        description: "قناع كولاجين لبشرة شابة",
        price: 153,
        oldPrice: 180,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=300&h=300&fit=crop",
        rating: 5,
        reviews: 203,
        badge: "sale",
        badgeText: "خصم 15%"
    },
    {
        id: 5,
        name: "SPF 50+ Sunscreen",
        nameEn: "SPF 50+ Sunscreen",
        category: "حماية شمسية",
        description: "حماية متقدمة من أشعة UV الضارة",
        price: 175,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=300&h=300&fit=crop",
        rating: 5,
        reviews: 312,
        badge: null,
        badgeText: null
    },
    {
        id: 6,
        name: "Micellar Water",
        nameEn: "Micellar Water",
        category: "منظف",
        description: "إزالة المكياج بلطف دون شطف",
        price: 135,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=300&h=300&fit=crop",
        rating: 4,
        reviews: 156,
        badge: "new",
        badgeText: "جديد"
    }
];

// ========================================
// Cart State
// ========================================

let cart = {
    items: [],
    total: 0
};

// ========================================
// Utility Functions
// ========================================

function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += i < rating ? '★' : '☆';
    }
    return stars;
}

function formatPrice(price) {
    return `${price} ر.س`;
}

// ========================================
// Render Products
// ========================================

function renderProducts(productList = products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = productList.map(product => `
        <article class="product-card glass-card" data-id="${product.id}">
            ${product.badge ? `<div class="product-badge ${product.badge}">${product.badgeText}</div>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="count">(${product.reviews})</span>
                </div>
                <div class="price">
                    ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                    <span class="new-price">${formatPrice(product.price)}</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">أضف للسلة</button>
            </div>
        </article>
    `).join('');
}

// ========================================
// Cart Functions
// ========================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.items.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.items.push({
            ...product,
            quantity: 1
        });
    }

    updateCartTotal();
    updateCartCount();
    showNotification(`تمت إضافة "${product.name}" للسلة`);
}

function removeFromCart(productId) {
    cart.items = cart.items.filter(item => item.id !== productId);
    updateCartTotal();
    updateCartCount();
}

function updateCartCount() {
    const countElement = document.querySelector('.cart-count');
    if (countElement) {
        const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
    }
}

function updateCartTotal() {
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ========================================
// Notifications
// ========================================

function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        padding: '16px 24px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease-out',
        fontFamily: 'Cairo, sans-serif',
        fontSize: '0.95rem',
        color: '#1f2937'
    });

    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Search & Filter
// ========================================

function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.nameEn.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
}

// ========================================
// Initialize
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Glow Skincare - JavaScript Ready');
    
    // Products are already rendered in HTML
    // Initialize cart count
    updateCartCount();

    // Add smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('.glass-header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.8)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        products,
        cart,
        addToCart,
        removeFromCart,
        renderProducts,
        filterProducts,
        searchProducts
    };
}