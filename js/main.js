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
        name: "Frimora Serum",
        nameEn: "Frimora Serum",
        category: "سيروم",
        description: "يشد البشرة، يقلل الخطوط والتجاعيد، يحافظ على النضارة",
        price: 170,
        oldPrice: null,
        image: "img/p1.jpeg",
        rating: 5,
        reviews: 125,
        badge: "sale",
        badgeText: "أكثر مبيعاً"
    },
    {
        id: 2,
        name: "غسول",
        nameEn: "Cleanser",
        category: "غسول",
        description: "بينضف البشرة بعمق بيساعد على تفتيح وتوحيد اللون",
        price: 150,
        oldPrice: null,
        image: "img/p2.jpeg",
        rating: 5,
        reviews: 89,
        badge: "new",
        badgeText: "جديد"
    },
    {
        id: 3,
        name: "بادي لوشن FriMora",
        nameEn: "Body Lotion",
        category: "بادي لوشن",
        description: "هيضمن نعومة وترطيب جسمك برائحة جذابة",
        price: 140,
        oldPrice: null,
        image: "img/p3.jpeg",
        rating: 5,
        reviews: 67,
        badge: null,
        badgeText: null
    },
    {
        id: 4,
        name: "الكريم المرطب",
        nameEn: "Moisturizing Cream",
        category: "مرطب",
        description: "مناسب لكل أنواع البشرة",
        price: 110,
        oldPrice: null,
        image: "img/p4.jpeg",
        rating: 5,
        reviews: 203,
        badge: "sale",
        badgeText: "أكثر مبيعاً"
    },
    {
        id: 5,
        name: "Frimora Toner",
        nameEn: "Toner",
        category: "Toner",
        description: "قلل ظهور المسام، يقلل الدهون، بيعالج الحبوب",
        price: 130,
        oldPrice: null,
        image: "img/p5.jpeg",
        rating: 5,
        reviews: 312,
        badge: null,
        badgeText: null
    },
    {
        id: 6,
        name: "Frimora Body Butter",
        nameEn: "Body Butter",
        category: "Body Butter",
        description: "ترمم الجلد في وقت قياسي",
        price: 140,
        oldPrice: null,
        image: "img/p6.jpeg",
        rating: 5,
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

// WhatsApp number for orders
const WHATSAPP_NUMBER = "201040552150"; // Replace with actual number

// Shipping Zones Data
const shippingZones = [
    { id: "alex-abouqir", name: "الإسكندرية - أبو قير إلى محرم بك", cost: 40, time: "نفس اليوم" },
    { id: "alex-wardian", name: "الإسكندرية - Wardian إلى ك21", cost: 45, time: "نفس اليوم" },
    { id: "alex-awayed", name: "الإسكندرية - عوايد/المحمودية/أبيس", cost: 45, time: "نفس اليوم" },
    { id: "alex-outskirts", name: "الإسكندرية_outskirts (برج العرب/الماريوت/العمرية)", cost: 65, time: "72 ساعة" },
    { id: "cairo-giza", name: "القاهرة والجيزة", cost: 75, time: "48 ساعة" },
    { id: "cairo-outskirts", name: "القاهرة/الجيزة_outskirts والمدن الجديدة", cost: 90, time: "72 ساعة" },
    { id: "delta-canal", name: "الدلتا والقناة", cost: 80, time: "72-96 ساعة" },
    { id: "north-coast", name: "الساحل الشمالي", cost: 95, time: "72-96 ساعة" },
    { id: "upper-egypt", name: "الصعيد (المنيا/الفيوم/بنى سويف)", cost: 100, time: "72-120 ساعة" },
    { id: "south-egypt", name: "جنوب الصعيد (أسيوط/قنا/سوهاج/الأقصر)", cost: 110, time: "72-120 ساعة" },
    { id: "aswan", name: "أسوان", cost: 135, time: "72-120 ساعة" },
    { id: "red-sea", name: "البحر الأحمر", cost: 145, time: "72-120 ساعة" },
    { id: "matrouh", name: "مطروح", cost: 160, time: "72 ساعة" },
    { id: "new-valley-sinai", name: "الوادي الجديد وسيناء", cost: 175, time: "72 ساعة" }
];

// Current shipping selection
let currentShippingCost = 0;
let currentDeliveryTime = "";
let isBundleOrder = false;

// Check if cart contains only bundle items
function isBundleCart() {
    if (cart.items.length === 0) return false;
    // Check if all items are from the bundle (ids 1, 2, 4, 5)
    const bundleIds = [1, 2, 4, 5];
    return cart.items.every(item => bundleIds.includes(item.id)) && cart.items.length >= 4;
}

// Get bundle price
function getBundlePrice() {
    return 599;
}

// Shipping Calculator Function
function updateShipping() {
    const select = document.getElementById('shipping-zone');
    const costDisplay = document.getElementById('shipping-cost');
    const timeDisplay = document.getElementById('delivery-time');
    const totalDisplay = document.getElementById('order-total');
    const shippingRow = document.querySelector('.shipping-row');
    
    if (!select) return;
    
    const selectedZone = shippingZones.find(z => z.id === select.value);
    
    if (selectedZone) {
        currentShippingCost = selectedZone.cost;
        currentDeliveryTime = selectedZone.time;
        
        // Update displays
        if (costDisplay) {
            if (isBundleCart()) {
                costDisplay.textContent = 'مجاناً';
                costDisplay.style.color = '#10b981';
            } else {
                costDisplay.textContent = selectedZone.cost + ' ج.م';
                costDisplay.style.color = '#2d4717';
            }
        }
        
        if (timeDisplay) {
            timeDisplay.textContent = 'التوصيل: ' + selectedZone.time;
        }
        
        // Update total
        if (totalDisplay) {
            const productsTotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shippingCost = isBundleCart() ? 0 : currentShippingCost;
            const total = isBundleCart() ? getBundlePrice() : (productsTotal + shippingCost);
            totalDisplay.textContent = total + ' ج.م';
        }
    }
}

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
    return `${price} ج.م`;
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
    
    // Open cart modal automatically
    setTimeout(() => openCartModal(), 500);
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
// Cart Modal & Quantity Control
// ========================================

function openCartModal() {
    const modal = createCartModal();
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function createCartModal() {
    const modal = document.createElement('div');
    modal.id = 'cart-modal';
    modal.className = 'cart-modal';
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    modal.innerHTML = `
        <div class="cart-modal-overlay" onclick="closeCartModal()"></div>
        <div class="cart-modal-content">
            <div class="cart-modal-header">
                <h3>سلة المشتريات</h3>
                <button class="close-cart-btn" onclick="closeCartModal()">✕</button>
            </div>
            <div class="cart-modal-body">
                ${cart.items.length === 0 ? 
                    '<p class="empty-cart">السلة فارغة</p>' : 
                    cart.items.map(item => `
                        <div class="cart-item" data-id="${item.id}">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                            <div class="cart-item-info">
                                <h4>${item.name}</h4>
                                <p class="cart-item-price">${item.price} ج.م</p>
                                <div class="cart-item-quantity">
                                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                                    <span>${item.quantity}</span>
                                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                                </div>
                            </div>
                            <button class="remove-item-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                        </div>
                    `).join('')
                }
            </div>
            ${cart.items.length > 0 ? `
                <div class="cart-modal-footer">
                    <div class="checkout-form">
                        <h4>بيانات التوصيل</h4>
                        <div class="form-group">
                            <input type="text" id="customer-name" placeholder="الاسم الكامل *" required>
                        </div>
                        <div class="form-group">
                            <input type="tel" id="customer-phone" placeholder="رقم الهاتف *" required>
                        </div>
                        <div class="form-group">
                            <input type="text" id="customer-address" placeholder="العنوان الكامل *" required>
                        </div>
                        <div class="form-group">
                            <select id="shipping-zone" onchange="updateShipping()" required>
                                <option value="">اختر منطقة الشحن *</option>
                                ${shippingZones.map(zone => `<option value="${zone.id}">${zone.name} (${zone.cost} ج.م - ${zone.time})</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <textarea id="customer-notes" placeholder="ملاحظات على الطلب (اختياري)" rows="2"></textarea>
                        </div>
                    </div>
                    <div class="cart-total">
                        <div class="total-row">
                            <span>منتجات:</span>
                            <span>${total} ج.م</span>
                        </div>
                        <div class="total-row shipping-row">
                            <span>شحن:</span>
                            <span id="shipping-cost">--</span>
                        </div>
                        <div class="total-row grand-total">
                            <span>الإجمالي:</span>
                            <span class="total-amount" id="order-total">${total} ج.م</span>
                        </div>
                    </div>
                    <button class="checkout-btn" onclick="sendToWhatsApp()">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        طلب عبر واتساب
                    </button>
                </div>
            ` : ''}
        </div>
    `;
    
    // Add modal styles
    addModalStyles();
    
    return modal;
}

function addModalStyles() {
    if (document.getElementById('cart-modal-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'cart-modal-styles';
    style.textContent = `
        .cart-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
        }
        .cart-modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        .cart-modal-content {
            position: relative;
            width: 100%;
            max-width: 420px;
            height: 100%;
            background: white;
            border-radius: 24px 24px 0 0;
            display: flex;
            flex-direction: column;
            animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
        }
        .cart-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            border-bottom: 1px solid #eee;
        }
        .cart-modal-header h3 {
            font-size: 1.3rem;
            color: #1f2937;
            margin: 0;
        }
        .close-cart-btn {
            background: #f3f4f6;
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            color: #6b7280;
        }
        .cart-modal-body {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
        }
        .empty-cart {
            text-align: center;
            color: #6b7280;
            padding: 40px 0;
        }
        .cart-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            background: #f9fafb;
            border-radius: 12px;
            margin-bottom: 12px;
        }
        .cart-item-image {
            width: 60px;
            height: 60px;
            object-fit: cover;
            border-radius: 8px;
        }
        .cart-item-info {
            flex: 1;
        }
        .cart-item-info h4 {
            font-size: 0.95rem;
            color: #1f2937;
            margin: 0 0 4px 0;
        }
        .cart-item-price {
            font-size: 0.9rem;
            color: #2d4717;
            font-weight: 600;
            margin: 0 0 8px 0;
        }
        .cart-item-quantity {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .cart-item-quantity button {
            width: 28px;
            height: 28px;
            border: 1px solid #ddd;
            background: white;
            border-radius: 6px;
            cursor: pointer;
            font-size: 1rem;
            color: #2d4717;
        }
        .cart-item-quantity span {
            font-weight: 600;
            color: #1f2937;
        }
        .remove-item-btn {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1.2rem;
        }
        .cart-modal-footer {
            padding: 20px;
            border-top: 1px solid #eee;
        }
        .cart-total {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
        }
        .cart-total span {
            font-size: 1rem;
            color: #6b7280;
        }
        .total-amount {
            font-size: 1.4rem !important;
            font-weight: 700 !important;
            color: #2d4717 !important;
        }
        .cart-total {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 16px;
            padding: 16px;
            background: #f9fafb;
            border-radius: 12px;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .total-row span {
            font-size: 0.95rem;
            color: #6b7280;
        }
        .shipping-row span:last-child {
            color: #2d4717;
            font-weight: 600;
        }
        .grand-total {
            padding-top: 8px;
            border-top: 1px solid #e5e7eb;
        }
        .grand-total span:first-child {
            font-size: 1.1rem;
            font-weight: 600;
            color: #1f2937;
        }
        .checkout-btn {
            width: 100%;
            background: linear-gradient(135deg, #2d4717 0%, #4a7a2a 100%);
            color: white;
            border: none;
            padding: 16px;
            border-radius: 14px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            font-family: Cairo, sans-serif;
        }
        .checkout-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(45, 71, 23, 0.4);
        }
        .checkout-form {
            margin-bottom: 16px;
            padding: 16px;
            background: #f9fafb;
            border-radius: 12px;
        }
        .checkout-form h4 {
            font-size: 1rem;
            color: #1f2937;
            margin: 0 0 12px 0;
            text-align: center;
        }
        .form-group {
            margin-bottom: 10px;
        }
        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            font-size: 0.95rem;
            font-family: Cairo, sans-serif;
            background: white;
            color: #1f2937;
            box-sizing: border-box;
        }
        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #2d4717;
            box-shadow: 0 0 0 3px rgba(45, 71, 23, 0.1);
        }
        .form-group input::placeholder,
        .form-group textarea::placeholder {
            color: #9ca3af;
        }
        .form-group select {
            width: 100%;
            padding: 12px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            font-size: 0.95rem;
            font-family: Cairo, sans-serif;
            background: white;
            color: #1f2937;
            cursor: pointer;
            box-sizing: border-box;
        }
        .form-group select:focus {
            outline: none;
            border-color: #2d4717;
            box-shadow: 0 0 0 3px rgba(45, 71, 23, 0.1);
        }
    `;
    document.head.appendChild(style);
}

function updateQuantity(productId, change) {
    const item = cart.items.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartTotal();
            updateCartCount();
            // Refresh modal
            closeCartModal();
            setTimeout(openCartModal, 100);
        }
    }
}

function sendToWhatsApp() {
    if (cart.items.length === 0) return;
    
    // Get customer data
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const shippingZone = document.getElementById('shipping-zone').value;
    const notes = document.getElementById('customer-notes').value.trim();
    
    // Validate required fields
    if (!name || !phone || !address) {
        showNotification('يرجى填写 جميع الحقول الإلزامية');
        return;
    }
    
    if (!shippingZone) {
        showNotification('يرجى اختيار منطقة الشحن');
        return;
    }
    
    const selectedZone = shippingZones.find(z => z.id === shippingZone);
    const isBundle = isBundleCart();
    const shippingCost = isBundle ? 0 : selectedZone.cost;
    
    let message = "*طلب جديد من Frimora*%0A%0A";
    
    // Customer info
    message += "--- بيانات العميل ---%0A";
    message += `*الاسم:* ${name}%0A`;
    message += `*رقم الهاتف:* ${phone}%0A`;
    message += `*العنوان:* ${address}%0A`;
    message += `*منطقة الشحن:* ${selectedZone.name}%0A`;
    message += `*تكلفة الشحن:* ${isBundle ? 'مجاناً 🎁' : selectedZone.cost + ' ج.م'}%0A`;
    message += `*وقت التوصيل:* ${selectedZone.time}%0A`;
    if (notes) {
        message += `*ملاحظات:* ${notes}%0A`;
    }
    message += "%0A";
    
    // Products
    if (isBundle) {
        message += "--- الباقة ---%0A";
        message += `🎁 *باقة العناية الشاملة*%0A`;
        message += `1. Frimora Serum - سيروم%0A`;
        message += `2. غسول - cleanser%0A`;
        message += `3. الكريم المرطب - moisturizer%0A`;
        message += `4. Frimora Toner%0A%0A`;
    } else {
        message += "--- المنتجات ---%0A";
        cart.items.forEach((item, index) => {
            message += `${index + 1}. *${item.name}*%0A`;
            message += `   السعر: ${item.price} ج.م × ${item.quantity} = ${item.price * item.quantity} ج.م%0A%0A`;
        });
    }
    
    const total = isBundle ? getBundlePrice() : cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += "--- الإجمالي ---%0A";
    message += `*المجموع: ${total} ج.م*${isBundle ? ' (شامل الشحن المجاني)' : ' (شامل الشحن)'}%0A%0A`;
    message += "شكراً لطلبك من Frimora! 💚";
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after order
    cart.items = [];
    cart.total = 0;
    updateCartCount();
    closeCartModal();
    showNotification("تم إرسال الطلب بنجاح!");
}

// Order from hero product directly
function orderHeroProduct() {
    // Show a prompt for shipping zone selection
    let zoneList = shippingZones.map((z, i) => `${i + 1}. ${z.name} (${z.cost} ج.م - ${z.time})`).join('\n');
    
    let zoneChoice = prompt(`اختر منطقة الشحن:\n${zoneList}\n\nأدخل رقم المنطقة (1-${shippingZones.length}):`);
    
    if (!zoneChoice) return;
    
    let zoneIndex = parseInt(zoneChoice) - 1;
    if (isNaN(zoneIndex) || zoneIndex < 0 || zoneIndex >= shippingZones.length) {
        showNotification('يرجى اختيار منطقة صحيحة');
        return;
    }
    
    let zone = shippingZones[zoneIndex];
    let productPrice = 110; // Hero product price
    let total = productPrice + zone.cost;
    
    let message = `*طلب جديد من Frimora*%0A%0A`;
    message += `*المنتج:* سيروم للعناية بالبشرة%0A`;
    message += `*السعر:* ${productPrice} ج.م%0A%0A`;
    message += `--- الشحن ---%0A`;
    message += `*المنطقة:* ${zone.name}%0A`;
    message += `*تكلفة الشحن:* ${zone.cost} ج.م%0A`;
    message += `*وقت التوصيل:* ${zone.time}%0A%0A`;
    message += `--- الإجمالي ---%0A`;
    message += `*المجموع: ${total} ج.م* (شامل الشحن)%0A%0A`;
    message += `شكراً لطلبك من Frimora! 💚`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    showNotification("سيتم توجيهك للواتساب لإتمام الطلب!");
}

// Order Bundle function
function orderBundle() {
    // Add bundle products to cart
    addBundleToCart();
    
    // Open cart modal
    openCartModal();
    
    showNotification("تمت إضافة الباقة للسلة - الشحن مجاني!");
}

// Add bundle products to cart
function addBundleToCart() {
    const bundleProducts = [
        { id: 1, name: "Frimora Serum", nameEn: "Frimora Serum", category: "سيروم", description: "سيروم العناية بالبشرة", price: 170, image: "img/p1.jpeg" },
        { id: 2, name: "غسول", nameEn: "Cleanser", category: "غسول", description: "غسول للتنظيف العميق", price: 150, image: "img/p2.jpeg" },
        { id: 4, name: "الكريم المرطب", nameEn: "Moisturizer", category: "مرطب", description: "كريم مرطب", price: 110, image: "img/p4.jpeg" },
        { id: 5, name: "Frimora Toner", nameEn: "Toner", category: "Toner", description: "تونر", price: 130, image: "img/p5.jpeg" }
    ];
    
    // Clear cart and add bundle only
    cart.items = [];
    
    bundleProducts.forEach(product => {
        cart.items.push({
            ...product,
            quantity: 1
        });
    });
    
    updateCartTotal();
    updateCartCount();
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

// ========================================
// Carousel / Slider Functionality
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');
    
    if (!track) return;
    
    const slides = track.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    let currentIndex = 0;
    
    // Get visible slides based on screen size
    function getVisibleSlides() {
        const width = window.innerWidth;
        if (width <= 480) return 1;
        if (width <= 768) return 2;
        if (width <= 1024) return 3;
        return 4;
    }
    
    // Calculate scroll position for a given index
    function scrollToIndex(index) {
        const visible = getVisibleSlides();
        const slide = slides[0];
        const slideWidth = slide.offsetWidth + 20; // width + gap
        const scrollPosition = index * slideWidth;
        
        track.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
        
        currentIndex = index;
        updateDots();
    }
    
    // Create dots
    function createDots() {
        const visible = getVisibleSlides();
        const dotCount = Math.max(1, totalSlides - visible + 1);
        
        dotsContainer.innerHTML = '';
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => scrollToIndex(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    // Update dots
    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Calculate current index based on scroll position
    function updateCurrentIndex() {
        const visible = getVisibleSlides();
        const slide = slides[0];
        const slideWidth = slide.offsetWidth + 20;
        const scrollLeft = track.scrollLeft;
        const newIndex = Math.round(scrollLeft / slideWidth);
        const maxIndex = Math.max(0, totalSlides - visible);
        
        currentIndex = Math.min(newIndex, maxIndex);
        updateDots();
    }
    
    // Next slide
    function nextSlide() {
        const visible = getVisibleSlides();
        const maxIndex = Math.max(0, totalSlides - visible);
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        scrollToIndex(currentIndex);
    }
    
    // Previous slide
    function prevSlide() {
        const visible = getVisibleSlides();
        const maxIndex = Math.max(0, totalSlides - visible);
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex;
        }
        scrollToIndex(currentIndex);
    }
    
    // Button events
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        nextSlide();
    });
    
    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        prevSlide();
    });
    
    // Track scroll event for dots
    track.addEventListener('scroll', () => {
        updateCurrentIndex();
    });
    
    // Touch/Swipe - native scroll handles this
    track.addEventListener('touchmove', (e) => {
        // Let native scroll handle swipe
    }, { passive: true });
    
    // Auto-play
    let autoPlayInterval = setInterval(nextSlide, 4000);
    
    // Pause on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    
    track.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 4000);
    });
    
    // Resize handler
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            createDots();
            scrollToIndex(currentIndex);
        }, 100);
    });
    
    // Initialize
    setTimeout(() => {
        createDots();
    }, 200);
});