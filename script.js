// Product Data for All Categories
const products = {
    electronics: [
        {
            id: 'el-1',
            name: "PlayStation 5 Console",
            category: "gaming",
            price: 65000,
            image: "assets/images/ps5.jpg",
            description: "Next-gen gaming console with ultra-high speed SSD",
            specs: ["825GB SSD", "4K UHD Blu-ray", "120fps support"]
        },
        {
            id: 'el-2',
            name: "Xbox Series X",
            category: "gaming",
            price: 65000,
            image: "assets/images/xbox.jpg",
            description: "Powerful gaming console with 12 teraflops of power",
            specs: ["1TB SSD", "4K gaming", "Backward compatible"]
        },
        {
            id: 'el-3',
            name: "MacBook Pro 14\"",
            category: "laptops",
            price: 1999,
            image: "assets/images/macbook.jpg",
            description: "Professional laptop with M1 Pro chip",
            specs: ["16GB RAM", "512GB SSD", "Liquid Retina XDR display"]
        },
        {
            id: 'el-4',
            name: "iPad Pro 12.9\"",
            category: "tablets",
            price: 1099,
            image: "assets/images/ipad.jpg",
            description: "Professional tablet with M1 chip",
            specs: ["128GB storage", "Liquid Retina display", "5G capable"]
        },
        {
            id: 'el-5',
            name: "AirPods Pro",
            category: "accessories",
            price: 2499,
            image: "assets/images/airpods.jpg",
            description: "Premium wireless earbuds with active noise cancellation",
            specs: ["Spatial audio", "Sweat resistant", "6hr battery life"]
        }
    ],
    fashion: [
        {
            id: 'fa-1',
            name: "Men's Casual Shirt",
            category: "men",
            price: 3999,
            size: ["s", "m", "l", "xl"],
            image: "assets/images/mens-shirt.jpg",
            colors: ["blue", "white", "black"]
        },
        {
            id: 'fa-2',
            name: "Women's Summer Dress",
            category: "women",
            price: 5999,
            size: ["s", "m", "l"],
            image: "assets/images/womens-dress.jpg",
            colors: ["red", "yellow", "blue"]
        },
        {
            id: 'fa-3',
            name: "Running Shoes",
            category: "shoes",
            price: 8999,
            size: ["7", "8", "9", "10", "11"],
            image: "assets/images/running-shoes.jpg",
            colors: ["black", "white", "blue"]
        },
        {
            id: 'fa-4',
            name: "Leather Wallet",
            category: "accessories",
            price: 2999,
            image: "assets/images/wallet.jpg",
            colors: ["brown", "black"]
        }
    ],
    beauty: [
        {
            id: 'be-1',
            name: "Chanel No. 5 Eau de Parfum",
            category: "fragrances",
            brand: "chanel",
            price: 12999,
            size: "100ml",
            image: "assets/images/chanel-perfume.jpg"
        },
        {
            id: 'be-2',
            name: "Dior Sauvage",
            category: "fragrances",
            brand: "dior",
            price: 9999,
            size: "100ml",
            image: "assets/images/dior-perfume.jpg"
        },
        {
            id: 'be-3',
            name: "Estée Lauder Night Cream",
            category: "skincare",
            brand: "estee",
            price: 7999,
            size: "50ml",
            image: "assets/images/night-cream.jpg"
        },
        {
            id: 'be-4',
            name: "Gucci Lipstick Set",
            category: "makeup",
            brand: "gucci",
            price: 4999,
            image: "assets/images/lipstick-set.jpg"
        }
    ]
};

// Shopping Cart
let cart = [];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname.split('/').pop();
    
    if (path === 'electronics.html') {
        loadProducts('electronics');
    } else if (path === 'fashion.html') {
        loadProducts('fashion');
    } else if (path === 'beauty.html') {
        loadProducts('beauty');
    }
    
    // Load cart from localStorage if available
    const savedCart = localStorage.getItem('trishaStoresCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
    
    // Set up event listeners
    setupEventListeners();
});

// Load Products for Specific Page
function loadProducts(category) {
    const container = document.getElementById(`${category}-products`);
    if (!container) return;
    
    container.innerHTML = '';
    
    products[category].forEach(product => {
        const productCard = createProductCard(product, category);
        container.innerHTML += productCard;
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.id;
            const product = getProductById(productId);
            addToCart(product);
        });
    });
    
    // Set up filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
    
    // Set up sort dropdown
    document.getElementById('sort')?.addEventListener('change', function() {
        sortProducts(this.value);
    });
}

// Create Product Card HTML
function createProductCard(product, category) {
    let sizeOptions = '';
    if (product.size) {
        sizeOptions = `
            <div class="product-size">
                <label>Size:</label>
                <select class="size-select">
                    ${product.size.map(size => `<option value="${size}">${size.toUpperCase()}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    let colorOptions = '';
    if (product.colors) {
        colorOptions = `
            <div class="product-colors">
                <label>Color:</label>
                <select class="color-select">
                    ${product.colors.map(color => `<option value="${color}">${color.charAt(0).toUpperCase() + color.slice(1)}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">ksh ${product.price.toFixed(2)}</span>
                </div>
                ${sizeOptions}
                ${colorOptions}
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
}

// Get Product by ID
function getProductById(id) {
    for (const category in products) {
        const product = products[category].find(p => p.id === id);
        if (product) return product;
    }
    return null;
}

// Add to Cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        // Get selected size and color if available
        const sizeSelect = document.querySelector(`.add-to-cart[data-id="${product.id}"]`)?.closest('.product-info')?.querySelector('.size-select');
        const colorSelect = document.querySelector(`.add-to-cart[data-id="${product.id}"]`)?.closest('.product-info')?.querySelector('.color-select');
        
        cart.push({
            ...product,
            quantity: 1,
            selectedSize: sizeSelect ? sizeSelect.value : null,
            selectedColor: colorSelect ? colorSelect.value : null
        });
    }
    
    updateCart();
    showAlert('Item added to cart!');
}

// Update Cart Display
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Save cart to localStorage
    localStorage.setItem('trishaStoresCart', JSON.stringify(cart));
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotalElement.textContent = 'ksh 0.00';
        checkoutBtn.disabled = true;
        return;
    }
    
    checkoutBtn.disabled = false;
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        
        const sizeInfo = item.selectedSize ? `<p>Size: ${item.selectedSize.toUpperCase()}</p>` : '';
        const colorInfo = item.selectedColor ? `<p>Color: ${item.selectedColor.charAt(0).toUpperCase() + item.selectedColor.slice(1)}</p>` : '';
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        ${sizeInfo}
                        ${colorInfo}
                        <p>ksh ${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn decrease" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase" data-index="${index}">+</button>
                    </div>
                    <div class="remove-item" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            if (this.classList.contains('increase')) {
                cart[index].quantity += 1;
            } else if (this.classList.contains('decrease')) {
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                } else {
                    cart.splice(index, 1);
                }
            }
            updateCart();
        });
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            cart.splice(index, 1);
            updateCart();
        });
    });
    
    cartTotalElement.textContent = `ksh${total.toFixed(2)}`;
    
    // Set up checkout button
    checkoutBtn.onclick = function() {
        checkout();
    };
}

// Checkout via WhatsApp
function checkout() {
    if (cart.length === 0) return;
    
    let message = "Hello Trisha Stores,%0A%0AI would like to order:%0A%0A";
    
    cart.forEach(item => {
        const sizeInfo = item.selectedSize ? ` (Size: ${item.selectedSize.toUpperCase()})` : '';
        const colorInfo = item.selectedColor ? ` (Color: ${item.selectedColor.charAt(0).toUpperCase() + item.selectedColor.slice(1)})` : '';
        
        message += `- ${item.name}${sizeInfo}${colorInfo} x ${item.quantity} = ksh ${(item.price * item.quantity).toFixed(2)}%0A`;
    });
    
    message += `%0ATotal: $${getCartTotal().toFixed(2)}%0A%0APlease let me know how to proceed with payment and delivery.`;
    
    const whatsappUrl = `https://wa.me/0792080858?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Get Cart Total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Filter Products
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Sort Products
function sortProducts(criteria) {
    const path = window.location.pathname.split('/').pop();
    let category = '';
    
    if (path === 'electronics.html') category = 'electronics';
    else if (path === 'fashion.html') category = 'fashion';
    else if (path === 'beauty.html') category = 'beauty';
    else return;
    
    let sortedProducts = [...products[category]];
    
    switch (criteria) {
        case 'newest':
            // Assuming newer products are at the end of the array
            sortedProducts.reverse();
            break;
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
        default:
            // Default sorting (as in original array)
            break;
    }
    
    const container = document.getElementById(`${category}-products`);
    container.innerHTML = '';
    
    sortedProducts.forEach(product => {
        const productCard = createProductCard(product, category);
        container.innerHTML += productCard;
    });
    
    // Reattach event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.id;
            const product = getProductById(productId);
            addToCart(product);
        });
    });
}

// Show Alert
function showAlert(message) {
    const alert = document.createElement('div');
    alert.className = 'alert';
    alert.textContent = message;
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Set Up Event Listeners
function setupEventListeners() {
    // Back to top button
    window.addEventListener('scroll', function() {
        const backToTop = document.querySelector('.back-to-top');
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    document.querySelector('.back-to-top')?.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Checkout button if exists
    document.getElementById('checkout-btn')?.addEventListener('click', checkout);
}