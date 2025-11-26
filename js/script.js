// ==========================================================================
   Undulating Sparkler Handle Shop - Interactive JavaScript
   ==========================================================================

// DOM Elements
const cartButton = document.querySelector('.cart-button');
const cartSidebar = document.querySelector('.cart-sidebar');
const overlay = document.querySelector('.overlay');
const closeCartBtn = document.querySelector('.btn-close');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.querySelector('.cart-items');
const cartCountElement = document.querySelector('.cart-count');
const cartTotalAmount = document.querySelector('.cart-total-amount');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

// State Management
let cart = [];
let isCartOpen = false;
let isMobileMenuOpen = false;

// Product Data
const products = {
  'golden-wave': {
    id: 'golden-wave',
    name: 'Golden Wave',
    price: 45.00,
    image: 'https://picsum.photos/seed/sparkler1/400/300.jpg',
    description: 'Elegant golden handle with flowing wave design'
  },
  'silver-spiral': {
    id: 'silver-spiral',
    name: 'Silver Spiral',
    price: 38.00,
    image: 'https://picsum.photos/seed/sparkler2/400/300.jpg',
    description: 'Classic silver spiral with modern twist'
  },
  'royal-blue': {
    id: 'royal-blue',
    name: 'Royal Blue Cascade',
    price: 52.00,
    image: 'https://picsum.photos/seed/sparkler3/400/300.jpg',
    description: 'Deep blue with cascading undulating pattern'
  },
  'purple-dream': {
    id: 'purple-dream',
    name: 'Purple Dream',
    price: 48.00,
    image: 'https://picsum.photos/seed/sparkler4/400/300.jpg',
    description: 'Mystical purple with ethereal design'
  }
};

// ==========================================================================
   Cart Functionality
   ==========================================================================

function openCart() {
  isCartOpen = true;
  cartSidebar.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Set ARIA attributes
  cartSidebar.setAttribute('aria-hidden', 'false');
  overlay.setAttribute('aria-hidden', 'false');
  
  // Focus management
  closeCartBtn.focus();
}

function closeCart() {
  isCartOpen = false;
  cartSidebar.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  
  // Set ARIA attributes
  cartSidebar.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  
  // Return focus to cart button
  cartButton.focus();
}

function addToCart(productId) {
  const product = products[productId];
  if (!product) return;
  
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
  showAddedToCartFeedback(product.name);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = newQuantity;
      updateCart();
    }
  }
}

function updateCart() {
  renderCartItems();
  updateCartCount();
  updateCartTotal();
  saveCartToStorage();
}

function renderCartItems() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    return;
  }
  
  const cartHTML = cart.map(item => `
    <div class="cart-item" data-product-id="${item.id}">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
      </div>
      <div class="cart-item-quantity">
        <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
        <span class="quantity-value">${item.quantity}</span>
        <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove item">×</button>
    </div>
  `).join('');
  
  cartItemsContainer.innerHTML = cartHTML;
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElement.textContent = totalItems;
  cartButton.setAttribute('data-cart-count', totalItems);
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotalAmount.textContent = `$${total.toFixed(2)}`;
}

function showAddedToCartFeedback(productName) {
  // Create feedback element
  const feedback = document.createElement('div');
  feedback.className = 'add-to-cart-feedback';
  feedback.textContent = `${productName} added to cart!`;
  feedback.setAttribute('role', 'alert');
  feedback.setAttribute('aria-live', 'polite');
  
  // Style the feedback
  Object.assign(feedback.style, {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    background: 'var(--color-success)',
    color: 'white',
    padding: '12px 20px',
    borderRadius: '8px',
    boxShadow: 'var(--shadow-lg)',
    zIndex: '9999',
    transform: 'translateY(100px)',
    opacity: '0',
    transition: 'all 0.3s ease'
  });
  
  document.body.appendChild(feedback);
  
  // Animate in
  setTimeout(() => {
    feedback.style.transform = 'translateY(0)';
    feedback.style.opacity = '1';
  }, 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    feedback.style.transform = 'translateY(100px)';
    feedback.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(feedback);
    }, 300);
  }, 3000);
}

// ==========================================================================
   Local Storage
   ==========================================================================

function saveCartToStorage() {
  localStorage.setItem('sparkler-cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem('sparkler-cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCart();
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      cart = [];
    }
  }
}

// ==========================================================================
   Mobile Menu
   ==========================================================================

function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  
  if (isMobileMenuOpen) {
    navMenu.style.display = 'flex';
    navMenu.style.position = 'absolute';
    navMenu.style.top = '100%';
    navMenu.style.left = '0';
    navMenu.style.right = '0';
    navMenu.style.background = 'white';
    navMenu.style.flexDirection = 'column';
    navMenu.style.padding = '20px';
    navMenu.style.boxShadow = 'var(--shadow-lg)';
    navMenu.style.borderRadius = '0 0 12px 12px';
    
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    mobileMenuToggle.querySelector('.hamburger').style.background = 'var(--color-primary-600)';
  } else {
    navMenu.style.display = 'none';
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    mobileMenuToggle.querySelector('.hamburger').style.background = 'var(--color-gray-700)';
  }
}

// ==========================================================================
   Smooth Scroll
   ==========================================================================

function smoothScrollTo(target) {
  const element = document.querySelector(target);
  if (element) {
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = element.offsetTop - headerHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// ==========================================================================
   Enhanced Interactions
   ==========================================================================

function addRippleEffect(button, event) {
  const ripple = document.createElement('span');
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.classList.add('ripple');
  
  button.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

function animateOnScroll() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  document.querySelectorAll('.product-card, .feature-card, .section-title').forEach(el => {
    observer.observe(el);
  });
}

// ==========================================================================
   Keyboard Navigation
   ==========================================================================

function handleKeyboardNavigation(event) {
  // ESC key closes cart and mobile menu
  if (event.key === 'Escape') {
    if (isCartOpen) {
      closeCart();
    } else if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  }
  
  // Tab trap for cart sidebar
  if (isCartOpen && event.key === 'Tab') {
    const focusableElements = cartSidebar.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }
}

// ==========================================================================
   Event Listeners
   ==========================================================================

function initializeEventListeners() {
  // Cart functionality
  cartButton.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  
  // Add to cart buttons
  addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const productId = button.getAttribute('data-product');
      addToCart(productId);
      addRippleEffect(button, e);
    });
  });
  
  // Mobile menu
  mobileMenuToggle.addEventListener('click', toggleMobileMenu);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboardNavigation);
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href');
      if (target !== '#') {
        smoothScrollTo(target);
        
        // Close mobile menu if open
        if (isMobileMenuOpen) {
          toggleMobileMenu();
        }
      }
    });
  });
  
  // Ripple effect for all buttons
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
      if (!this.classList.contains('add-to-cart')) {
        addRippleEffect(this, e);
      }
    });
  });
  
  // Window resize handler
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && isMobileMenuOpen) {
      toggleMobileMenu();
    }
  });
  
  // Handle visibility change for cart sync across tabs
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      loadCartFromStorage();
    }
  });
}

// ==========================================================================
   Initialize Application
   ==========================================================================

function initializeApp() {
  // Load saved cart
  loadCartFromStorage();
  
  // Initialize event listeners
  initializeEventListeners();
  
  // Initialize scroll animations
  animateOnScroll();
  
  // Add loading animation removal
  document.body.classList.add('loaded');
  
  console.log('🎉 Undulating Sparkler Handle Shop initialized successfully!');
}

// ==========================================================================
   CSS for dynamic styles
   ==========================================================================

const dynamicStyles = `
  <style>
    .cart-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border-bottom: 1px solid var(--color-gray-200);
      animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    .cart-item-image {
      width: 60px;
      height: 60px;
      border-radius: 8px;
      overflow: hidden;
      flex-shrink: 0;
    }
    
    .cart-item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .cart-item-details {
      flex: 1;
    }
    
    .cart-item-name {
      font-weight: 600;
      margin-bottom: 4px;
      color: var(--color-gray-900);
    }
    
    .cart-item-price {
      color: var(--color-gray-600);
      font-size: 14px;
    }
    
    .cart-item-quantity {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .quantity-btn {
      width: 28px;
      height: 28px;
      border: 1px solid var(--color-gray-300);
      background: var(--color-white);
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }
    
    .quantity-btn:hover {
      background: var(--color-primary-50);
      border-color: var(--color-primary-300);
    }
    
    .quantity-value {
      min-width: 20px;
      text-align: center;
      font-weight: 500;
    }
    
    .cart-item-remove {
      width: 28px;
      height: 28px;
      border: none;
      background: var(--color-error);
      color: white;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      transition: all 0.2s ease;
    }
    
    .cart-item-remove:hover {
      background: #dc2626;
    }
    
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }
    
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .animate-in {
      animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    body.loaded {
      opacity: 1;
    }
    
    body {
      opacity: 0;
      transition: opacity 0.3s ease;
    }
  </style>
`;

// Inject dynamic styles
document.head.insertAdjacentHTML('beforeend', dynamicStyles);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;