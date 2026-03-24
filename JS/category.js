/**
 * CATEGORY PAGES JAVASCRIPT - OPTIMA TRADE
 * Gestion des interactions pour les pages de catégories de produits
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================================================
    // 1. SMOOTH SCROLL POUR LES ANCRES
    // ========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========================================================================
    // 2. ANIMATION AU SCROLL - INTERSECTION OBSERVER
    // ========================================================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les produits
    document.querySelectorAll('.product-item').forEach(item => {
        observer.observe(item);
    });

    // ========================================================================
    // 3. BOUTON RETOUR EN HAUT
    // ========================================================================
    const createBackToTop = () => {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'back-to-top';
        button.setAttribute('aria-label', 'Retour en haut');
        document.body.appendChild(button);

        // Style du bouton
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-color, #3A999C);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
        `;

        // Afficher/masquer le bouton au scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                button.style.opacity = '1';
                button.style.visibility = 'visible';
            } else {
                button.style.opacity = '0';
                button.style.visibility = 'hidden';
            }
        });

        // Action au clic
        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Hover effect
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-5px)';
            button.style.background = 'var(--primary-dark, #2E7D7D)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.background = 'var(--primary-color, #3A999C)';
        });
    };

    createBackToTop();

    // ========================================================================
    // 4. GESTION DES BOUTONS "DEMANDER UN DEVIS"
    // ========================================================================
    document.querySelectorAll('.btn-quote').forEach(button => {
        button.addEventListener('click', function(e) {
            // Récupérer le nom du produit
            const productItem = this.closest('.product-item');
            const productName = productItem ? 
                productItem.querySelector('.product-name').textContent : 
                '';

            // Stocker dans sessionStorage pour pré-remplir le formulaire de contact
            if (productName) {
                sessionStorage.setItem('selectedProduct', productName);
            }
        });
    });

    // ========================================================================
    // 5. LAZY LOADING DES IMAGES
    // ========================================================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========================================================================
    // 6. FILTRE ET RECHERCHE (optionnel - pour future implémentation)
    // ========================================================================
    const initProductSearch = () => {
        const searchInput = document.getElementById('productSearch');
        if (!searchInput) return;

        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const products = document.querySelectorAll('.product-item');

            products.forEach(product => {
                const productName = product.querySelector('.product-name').textContent.toLowerCase();
                const productDesc = product.querySelector('.product-description').textContent.toLowerCase();
                
                if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
                    product.style.display = '';
                    product.style.animation = 'fadeInUp 0.4s ease-out';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    };

    initProductSearch();

    // ========================================================================
    // 7. ANIMATION DES COMPTEURS (si des stats sont ajoutées)
    // ========================================================================
    const animateCounters = () => {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 secondes
            const increment = target / (duration / 16); // 60 FPS
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            // Démarrer l'animation quand l'élément est visible
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        counterObserver.unobserve(entry.target);
                    }
                });
            });

            counterObserver.observe(counter);
        });
    };

    animateCounters();

    // ========================================================================
    // 8. GESTION DES BADGES PRODUITS
    // ========================================================================
    document.querySelectorAll('.product-badge').forEach(badge => {
        // Ajouter une animation au survol
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(-3deg)';
        });

        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0)';
        });
    });

    // ========================================================================
    // 9. PARTAGE SOCIAL (optionnel)
    // ========================================================================
    const initSocialShare = () => {
        const shareButtons = document.querySelectorAll('.share-button');
        
        shareButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.dataset.platform;
                const url = encodeURIComponent(window.location.href);
                const title = encodeURIComponent(document.title);

                let shareUrl = '';
                
                switch(platform) {
                    case 'facebook':
                        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                        break;
                    case 'twitter':
                        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                        break;
                    case 'linkedin':
                        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                        break;
                    case 'whatsapp':
                        shareUrl = `https://wa.me/?text=${title}%20${url}`;
                        break;
                }

                if (shareUrl) {
                    window.open(shareUrl, '_blank', 'width=600,height=400');
                }
            });
        });
    };

    initSocialShare();

    // ========================================================================
    // 10. GESTION DE L'ANNÉE ACTUELLE DANS LE FOOTER
    // ========================================================================
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // ========================================================================
    // 11. ANALYTICS - Tracking des clics sur les produits
    // ========================================================================
    document.querySelectorAll('.product-item').forEach(item => {
        item.addEventListener('click', function(e) {
            const productName = this.querySelector('.product-name').textContent;
            
            // Google Analytics (si configuré)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'product_click', {
                    'event_category': 'Products',
                    'event_label': productName,
                    'value': 1
                });
            }

            // Facebook Pixel (si configuré)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'ViewContent', {
                    content_name: productName
                });
            }
        });
    });

    // ========================================================================
    // 12. GESTION DES ERREURS D'IMAGES
    // ========================================================================
    document.querySelectorAll('.product-image img').forEach(img => {
        img.addEventListener('error', function() {
            // Si l'image ne charge pas, afficher une image par défaut
            if (!this.src.includes('data:image/svg+xml')) {
                console.log('Image failed to load, using fallback');
            }
        });
    });

    // ========================================================================
    // 13. PERFORMANCE - PRELOAD DES IMAGES AU HOVER
    // ========================================================================
    document.querySelectorAll('.product-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img && img.dataset.hoverSrc) {
                const hoverImg = new Image();
                hoverImg.src = img.dataset.hoverSrc;
            }
        });
    });

    // ========================================================================
    // 14. ACCESSIBILITÉ - NAVIGATION AU CLAVIER
    // ========================================================================
    document.querySelectorAll('.btn-quote, .product-item').forEach(element => {
        element.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                this.click();
            }
        });
    });

    // ========================================================================
    // 15. CONSOLE MESSAGE
    // ========================================================================
    console.log('%c✨ Optima Trade - Category Pages Loaded', 
        'color: #3A999C; font-size: 16px; font-weight: bold;');
    console.log('%cDeveloped with ❤️ for professional excellence', 
        'color: #2E7D7D; font-size: 12px;');
});

// ========================================================================
// EXPORT DES FONCTIONS UTILITAIRES
// ========================================================================
window.OptimaCategory = {
    scrollToTop: function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    getSelectedProduct: function() {
        return sessionStorage.getItem('selectedProduct');
    },
    
    clearSelectedProduct: function() {
        sessionStorage.removeItem('selectedProduct');
    }
};