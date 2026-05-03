// Корзина для магазина
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('motorossiya_cart')) || [];
        this.init();
    }

    init() {
        this.renderCart();
        this.updateCartCount();
        this.bindEvents();
        this.bindProductDetailEvents();
        this.initFilters();
    }

    escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    initFilters() {
        const shopFilterBtns = document.querySelectorAll('.shop-filter-btn');
        const productCards = document.querySelectorAll('.product-card');
        
        if (shopFilterBtns.length > 0 && productCards.length > 0) {
            shopFilterBtns.forEach(btn => {
                btn.removeEventListener('click', this.filterHandler);
                this.filterHandler = () => {
                    shopFilterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.dataset.filter;
                    
                    productCards.forEach(card => {
                        if (filter === 'all' || card.dataset.category === filter) {
                            card.style.display = '';
                            card.style.opacity = '0';
                            setTimeout(() => {
                                card.style.opacity = '1';
                            }, 50);
                        } else {
                            card.style.display = 'none';
                        }
                    });
                };
                btn.addEventListener('click', this.filterHandler);
            });
        }
    }

    bindEvents() {
        const addButtons = document.querySelectorAll('.add-to-cart-btn');
        addButtons.forEach(btn => {
            btn.removeEventListener('click', this.addHandler);
            this.addHandler = (e) => {
                e.stopPropagation();
                const card = btn.closest('.product-card');
                this.addToCart(card);
            };
            btn.addEventListener('click', this.addHandler);
        });

        const cartIcon = document.getElementById('cartIcon');
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        
        if (cartIcon && !cartIcon.hasListener) {
            cartIcon.addEventListener('click', () => {
                cartSidebar.classList.add('open');
                cartOverlay.classList.add('active');
            });
            cartIcon.hasListener = true;
        }

        const cartClose = document.getElementById('cartClose');
        if (cartClose && !cartClose.hasListener) {
            cartClose.addEventListener('click', () => {
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('active');
            });
            cartClose.hasListener = true;
        }

        if (cartOverlay && !cartOverlay.hasListener) {
            cartOverlay.addEventListener('click', () => {
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('active');
            });
            cartOverlay.hasListener = true;
        }

        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn && !checkoutBtn.hasListener) {
            checkoutBtn.addEventListener('click', () => {
                if (this.items.length === 0) {
                    this.showNotification('Корзина пуста!', 'error');
                    return;
                }
                this.showPhoneModal();
            });
            checkoutBtn.hasListener = true;
        }

        const productModal = document.getElementById('productModal');
        const productModalClose = document.getElementById('productModalClose');
        
        if (productModalClose && !productModalClose.hasListener) {
            productModalClose.addEventListener('click', () => {
                productModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            productModalClose.hasListener = true;
        }
        
        if (productModal && !productModal.hasListener) {
            productModal.addEventListener('click', (event) => {
                if (event.target === productModal) {
                    productModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
            productModal.hasListener = true;
        }
    }

    addToCart(card) {
        const id = card.dataset.id;
        const name = card.dataset.name;
        const price = parseInt(card.dataset.price);
        const img = card.querySelector('img')?.src || '';
        const description = card.dataset.description || '';
        
        const existingItem = this.items.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
            this.showNotification(`${name} добавлен в корзину! (теперь ${existingItem.quantity} шт.)`);
        } else {
            this.items.push({
                id: id,
                name: name,
                price: price,
                quantity: 1,
                img: img,
                description: description
            });
            this.showNotification(`${name} добавлен в корзину!`);
        }
        
        this.saveCart();
        this.renderCart();
        this.updateCartCount();
    }

    bindProductDetailEvents() {
        const detailButtons = document.querySelectorAll('.product-detail-btn');
        const productModal = document.getElementById('productModal');
        const modalProductContent = document.getElementById('modalProductContent');
        
        detailButtons.forEach(btn => {
            btn.removeEventListener('click', this.detailHandler);
            this.detailHandler = (e) => {
                e.stopPropagation();
                const card = btn.closest('.product-card');
                const id = card.dataset.id;
                const name = card.dataset.name;
                const price = parseInt(card.dataset.price);
                const img = card.querySelector('img')?.src || '';
                const description = card.dataset.description || card.querySelector('p')?.textContent || '';
                
                if (modalProductContent && productModal) {
                    modalProductContent.innerHTML = `
                        <div class="modal-product">
                            <div class="modal-product-images">
                                <img src="${img}" alt="${name}">
                            </div>
                            <div class="modal-product-info">
                                <h2>${this.escapeHtml(name)}</h2>
                                <div class="modal-product-price">${price.toLocaleString()} ₽</div>
                                <p class="modal-product-description">${this.escapeHtml(description)}</p>
                            </div>
                        </div>
                    `;
                    
                    productModal.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
            };
            btn.addEventListener('click', this.detailHandler);
        });
    }

    renderCart() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotalSpan = document.getElementById('cartTotal');
        
        if (!cartItemsContainer) return;
        
        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Корзина пуста</p>';
            if (cartTotalSpan) cartTotalSpan.textContent = '0 ₽';
            return;
        }
        
        let total = 0;
        let html = '';
        
        this.items.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            html += `
                <div class="cart-item" data-id="${item.id}" data-index="${index}">
                    <img src="${item.img || 'foto/placeholder.jpg'}" class="cart-item-img" alt="${item.name}" onerror="this.src='foto/placeholder.jpg'">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${this.escapeHtml(item.name)}</div>
                        <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn quantity-minus" data-id="${item.id}">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn quantity-plus" data-id="${item.id}">+</button>
                            <span class="cart-item-total">${itemTotal.toLocaleString()} ₽</span>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = html;
        if (cartTotalSpan) cartTotalSpan.textContent = total.toLocaleString() + ' ₽';
        
        const plusButtons = document.querySelectorAll('.quantity-plus');
        const minusButtons = document.querySelectorAll('.quantity-minus');
        const removeButtons = document.querySelectorAll('.cart-item-remove');
        
        plusButtons.forEach(btn => {
            btn.removeEventListener('click', this.plusHandler);
            this.plusHandler = (e) => {
                const id = btn.dataset.id;
                this.updateQuantity(id, 1);
            };
            btn.addEventListener('click', this.plusHandler);
        });
        
        minusButtons.forEach(btn => {
            btn.removeEventListener('click', this.minusHandler);
            this.minusHandler = (e) => {
                const id = btn.dataset.id;
                this.updateQuantity(id, -1);
            };
            btn.addEventListener('click', this.minusHandler);
        });
        
        removeButtons.forEach(btn => {
            btn.removeEventListener('click', this.removeHandler);
            this.removeHandler = (e) => {
                const id = btn.dataset.id;
                this.removeItem(id);
            };
            btn.addEventListener('click', this.removeHandler);
        });
    }

    updateQuantity(id, delta) {
        const item = this.items.find(item => item.id === id);
        if (item) {
            const newQuantity = item.quantity + delta;
            if (newQuantity <= 0) {
                this.removeItem(id);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.renderCart();
                this.updateCartCount();
            }
        }
    }

    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
        this.renderCart();
        this.updateCartCount();
        this.showNotification('Товар удалён из корзины');
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }

    saveCart() {
        localStorage.setItem('motorossiya_cart', JSON.stringify(this.items));
    }

    showNotification(message, type = 'success') {
        const oldNotifications = document.querySelectorAll('.cart-notification');
        oldNotifications.forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `cart-notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${this.escapeHtml(message)}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showPhoneModal() {
        const phoneModal = document.getElementById('phoneModal');
        const phoneInput = document.getElementById('phoneInput');
        const closeBtn = document.getElementById('phoneModalClose');
        const cancelBtn = document.getElementById('cancelOrderBtn');
        const submitBtn = document.getElementById('submitOrderBtn');
        
        if (!phoneModal) return;
        
        phoneModal.classList.add('active');
        if (phoneInput) phoneInput.value = '';
        
        const closeModal = () => {
            phoneModal.classList.remove('active');
            if (closeBtn) closeBtn.removeEventListener('click', closeModal);
            if (cancelBtn) cancelBtn.removeEventListener('click', closeModal);
            if (submitBtn) submitBtn.removeEventListener('click', submitOrder);
        };
        
        const submitOrder = () => {
            const phone = phoneInput.value.trim();
            if (!phone) {
                this.showNotification('Введите номер телефона!', 'error');
                return;
            }
            
            if (phone.length < 10) {
                this.showNotification('Введите корректный номер телефона!', 'error');
                return;
            }
            
            const order = {
                phone: phone,
                items: [...this.items],
                total: this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                date: new Date().toLocaleString('ru-RU')
            };
            
            console.log('Заказ:', order);
            
            this.showNotification('Спасибо! Мы свяжемся с вами в ближайшее время для подтверждения заказа.');
            
            this.items = [];
            this.saveCart();
            this.renderCart();
            this.updateCartCount();
            
            phoneModal.classList.remove('active');
            
            const cartSidebar = document.getElementById('cartSidebar');
            const cartOverlay = document.getElementById('cartOverlay');
            if (cartSidebar) cartSidebar.classList.remove('open');
            if (cartOverlay) cartOverlay.classList.remove('active');
            
            if (closeBtn) closeBtn.removeEventListener('click', closeModal);
            if (cancelBtn) cancelBtn.removeEventListener('click', closeModal);
            if (submitBtn) submitBtn.removeEventListener('click', submitOrder);
        };
        
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
        if (submitBtn) submitBtn.addEventListener('click', submitOrder);
        
        const overlayClick = (e) => {
            if (e.target === phoneModal) {
                closeModal();
                phoneModal.removeEventListener('click', overlayClick);
            }
        };
        phoneModal.addEventListener('click', overlayClick);
        
        const escHandler = (e) => {
            if (e.key === 'Escape' && phoneModal.classList.contains('active')) {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
});