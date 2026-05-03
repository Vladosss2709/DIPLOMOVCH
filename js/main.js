document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
    
    document.querySelectorAll('.nav-links a').forEach(item => {
        item.addEventListener('click', () => navLinks.classList.remove('active'));
    });
    
    const shopFilterBtns = document.querySelectorAll('.shop-filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (shopFilterBtns.length > 0 && productCards.length > 0) {
        shopFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                shopFilterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.dataset.filter;
                
                productCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                        card.style.opacity = '0';
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    const productModal = document.querySelector('.product-modal');
    const productCloseModal = document.querySelector('.product-close-modal');
    
    if (productModal && productCloseModal && !productCloseModal.hasListener) {
        productCloseModal.addEventListener('click', function() {
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        productCloseModal.hasListener = true;
    }
    
    if (productModal && !productModal.hasListener) {
        productModal.addEventListener('click', function(event) {
            if (event.target === productModal) {
                productModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        productModal.hasListener = true;
    }
});