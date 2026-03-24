// ==========================================
// OPTIMA TRADE - INDEX PAGE
// Gestion des langues et interactions COMPLÈTES
// ==========================================

// ==========================================
// TRADUCTIONS POUR LA PAGE INDEX
// ==========================================

const translations = {
    fr: {
        // Navigation
        'nav-home': 'Accueil',
        'nav-about': 'À Propos',
        'nav-products': 'Produits',
        'nav-services': 'Services',
        'nav-certifications': 'Certifications',
        'nav-contact': 'Contact',
        'btn-quote': 'Demander un Devis',
        
        // Hero
        'hero-badge': 'Leader en Afrique de l\'Ouest',
        'hero-title-main': 'Votre Partenaire en',
        'hero-title-highlight': 'Approvisionnement Industriel',
        'hero-subtitle': 'Intermédiation spécialisée pour les industries agroalimentaires en Afrique. Nous connectons fabricants et centrales d\'achat pour un approvisionnement fiable et compétitif.',
        'btn-discover': 'Découvrir Optima',
        'stat-countries': 'Pays en Afrique',
        'stat-clients': 'Clients Satisfaits',
        'stat-response': 'Temps de Réponse',
        
        // About
        'about-subtitle': 'Qui Sommes-Nous ?',
        'about-title': 'Leader en Approvisionnement Industriel',
        'about-description': 'Optima Trade est une société d\'intermédiation spécialisée dans la mise en relation entre centrales d\'achat et industries agroalimentaires. Basés à Douala au Cameroun, nous servons des clients dans toute l\'Afrique de l\'Ouest et le Maghreb.',
        'btn-learn-more': 'En Savoir Plus',
        
        // Services
        'services-subtitle': 'Nos Services',
        'services-title': 'Solutions Complètes d\'Approvisionnement',
        'service1-title': 'Sourcing et Intermédiation',
        'service1-text': 'Identification et sélection des meilleurs fournisseurs à travers nos centrales d\'achat partenaires.',
        'service2-title': 'Négociation Groupée',
        'service2-text': 'Mutualisation des volumes pour obtenir des prix plus compétitifs et des conditions plus stables.',
        'service3-title': 'Suivi Logistique',
        'service3-text': 'Assistance sur les délais, le transport, les documents de conformité et le contrôle qualité.',
        'service4-title': 'Conseil en Approvisionnement',
        'service4-text': 'Analyse de vos besoins, planification des achats et accompagnement pour éviter les ruptures.',
        'btn-all-services': 'Voir Tous les Services',
        
        // Products
        'products-subtitle': 'Nos Produits',
        'products-title': 'Large Gamme d\'Intrants',
        'products-description': 'Nous approvisionnons les industries agroalimentaires en matières premières et intrants de qualité',
        'product1-title': 'Additifs Alimentaires',
        'product1-description': 'Acide citrique, aspartame, conservateurs certifiés pour l\'industrie alimentaire.',
        'product2-title': 'Arômes et Essences',
        'product2-description': 'Large sélection d\'arômes pour boissons, confiseries et produits laitiers.',
        'product3-title': 'Cosmétique',
        'product3-description': 'Solutions nouvelles de cosmétiques pour les industriels.',
        'product4-title': 'Emballages',
        'product4-description': 'Solutions d\'emballage conformes aux normes pour l\'industrie agroalimentaire.',
        'btn-see-more': 'Voir Plus',
        
        // Why Choose
        'why-subtitle': 'Pourquoi Nous Choisir',
        'why-title': 'Votre Tranquillité d\'Esprit',
        'why1-title': 'Produits Certifiés',
        'why1-text': 'Conformes aux normes ISO, HACCP, FDA avec traçabilité complète',
        'why2-title': 'Prix Compétitifs',
        'why2-text': 'Tarifs stables grâce à nos partenariats avec les centrales d\'achat',
        'why3-title': 'Livraison Fiable',
        'why3-text': 'Approvisionnement continu pour éviter les ruptures de production',
        'why4-title': 'Transparence',
        'why4-text': 'Efficacité, transparence et fiabilité au cœur de nos relations',
        
        // CTA
        'cta-title': 'Prêt à Optimiser Votre Approvisionnement ?',
        'cta-text': 'Contactez-nous dès aujourd\'hui pour discuter de vos besoins',
        'btn-contact': 'Nous Contacter',
        'btn-products': 'Voir les Produits',
        
        // Footer
        'footer-description': 'Votre partenaire de confiance en approvisionnement industriel. Improve your business with Optima Trade.',
        'footer-nav-title': 'Navigation',
        'footer-presence-title': 'Notre Présence',
        'footer-contact-title': 'Contact',
        'footer-hours': 'Lun-Ven: 8h00-17h00',
        'footer-rights': 'Tous droits réservés',
        'country-cameroon': 'Cameroun',
        'country-ivory': 'Côte d\'Ivoire',
        'country-mali': 'Mali',
        'country-senegal': 'Sénégal',
        'country-congo': 'Congo'
    },
    
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-products': 'Products',
        'nav-services': 'Services',
        'nav-certifications': 'Certifications',
        'nav-contact': 'Contact',
        'btn-quote': 'Request Quote',
        
        // Hero
        'hero-badge': 'Leader in West Africa',
        'hero-title-main': 'Your Partner in',
        'hero-title-highlight': 'Industrial Supply',
        'hero-subtitle': 'Specialized intermediation for agri-food industries in Africa. We connect manufacturers and purchasing centers for reliable and competitive supply.',
        'btn-discover': 'Discover Optima',
        'stat-countries': 'Countries in Africa',
        'stat-clients': 'Satisfied Clients',
        'stat-response': 'Response Time',
        
        // About
        'about-subtitle': 'Who Are We?',
        'about-title': 'Leader in Industrial Supply',
        'about-description': 'Optima Trade is an intermediation company specialized in connecting purchasing centers and agri-food industries. Based in Douala, Cameroon, we serve clients throughout West Africa and the Maghreb.',
        'btn-learn-more': 'Learn More',
        
        // Services
        'services-subtitle': 'Our Services',
        'services-title': 'Complete Supply Solutions',
        'service1-title': 'Sourcing and Intermediation',
        'service1-text': 'Identification and selection of the best suppliers through our partner purchasing centers.',
        'service2-title': 'Group Negotiation',
        'service2-text': 'Volume pooling to obtain more competitive prices and more stable conditions.',
        'service3-title': 'Logistics Tracking',
        'service3-text': 'Assistance with deadlines, transport, compliance documents and quality control.',
        'service4-title': 'Supply Consulting',
        'service4-text': 'Analysis of your needs, purchasing planning and support to avoid shortages.',
        'btn-all-services': 'See All Services',
        
        // Products
        'products-subtitle': 'Our Products',
        'products-title': 'Wide Range of Inputs',
        'products-description': 'We supply agri-food industries with quality raw materials and inputs',
        'product1-title': 'Food Additives',
        'product1-description': 'Citric acid, aspartame, certified preservatives for the food industry.',
        'product2-title': 'Flavors and Essences',
        'product2-description': 'Wide selection of flavors for beverages, confectionery and dairy products.',
        'product3-title': 'Cosmetics',
        'product3-description': 'New cosmetic solutions for industrial clients.',
        'product4-title': 'Packaging',
        'product4-description': 'Packaging solutions compliant with standards for the agri-food industry.',
        'btn-see-more': 'See More',
        
        // Why Choose
        'why-subtitle': 'Why Choose Us',
        'why-title': 'Your Peace of Mind',
        'why1-title': 'Certified Products',
        'why1-text': 'Compliant with ISO, HACCP, FDA standards with complete traceability',
        'why2-title': 'Competitive Prices',
        'why2-text': 'Stable rates thanks to our partnerships with purchasing centers',
        'why3-title': 'Reliable Delivery',
        'why3-text': 'Continuous supply to avoid production interruptions',
        'why4-title': 'Transparency',
        'why4-text': 'Efficiency, transparency and reliability at the heart of our relationships',
        
        // CTA
        'cta-title': 'Ready to Optimize Your Supply?',
        'cta-text': 'Contact us today to discuss your needs',
        'btn-contact': 'Contact Us',
        'btn-products': 'See Products',
        
        // Footer
        'footer-description': 'Your trusted partner in industrial supply. Improve your business with Optima Trade.',
        'footer-nav-title': 'Navigation',
        'footer-presence-title': 'Our Presence',
        'footer-contact-title': 'Contact',
        'footer-hours': 'Mon-Fri: 8am-5pm',
        'footer-rights': 'All rights reserved',
        'country-cameroon': 'Cameroon',
        'country-ivory': 'Ivory Coast',
        'country-mali': 'Mali',
        'country-senegal': 'Senegal',
        'country-congo': 'Congo'
    },
    
    es: {
        // Navigation
        'nav-home': 'Inicio',
        'nav-about': 'Acerca de',
        'nav-products': 'Productos',
        'nav-services': 'Servicios',
        'nav-certifications': 'Certificaciones',
        'nav-contact': 'Contacto',
        'btn-quote': 'Solicitar Cotización',
        
        // Hero
        'hero-badge': 'Líder en África Occidental',
        'hero-title-main': 'Su Socio en',
        'hero-title-highlight': 'Suministro Industrial',
        'hero-subtitle': 'Intermediación especializada para industrias agroalimentarias en África. Conectamos fabricantes y centrales de compra para un suministro confiable y competitivo.',
        'btn-discover': 'Descubrir Optima',
        'stat-countries': 'Países en África',
        'stat-clients': 'Clientes Satisfechos',
        'stat-response': 'Tiempo de Respuesta',
        
        // About
        'about-subtitle': '¿Quiénes Somos?',
        'about-title': 'Líder en Suministro Industrial',
        'about-description': 'Optima Trade es una empresa de intermediación especializada en conectar centrales de compra e industrias agroalimentarias. Con sede en Douala, Camerún, servimos a clientes en toda África Occidental y el Magreb.',
        'btn-learn-more': 'Saber Más',
        
        // Services
        'services-subtitle': 'Nuestros Servicios',
        'services-title': 'Soluciones Completas de Suministro',
        'service1-title': 'Búsqueda e Intermediación',
        'service1-text': 'Identificación y selección de los mejores proveedores a través de nuestras centrales de compra asociadas.',
        'service2-title': 'Negociación Grupal',
        'service2-text': 'Agrupación de volúmenes para obtener precios más competitivos y condiciones más estables.',
        'service3-title': 'Seguimiento Logístico',
        'service3-text': 'Asistencia con plazos, transporte, documentos de cumplimiento y control de calidad.',
        'service4-title': 'Consultoría de Suministro',
        'service4-text': 'Análisis de sus necesidades, planificación de compras y acompañamiento para evitar escasez.',
        'btn-all-services': 'Ver Todos los Servicios',
        
        // Products
        'products-subtitle': 'Nuestros Productos',
        'products-title': 'Amplia Gama de Insumos',
        'products-description': 'Suministramos a las industrias agroalimentarias materias primas e insumos de calidad',
        'product1-title': 'Aditivos Alimentarios',
        'product1-description': 'Ácido cítrico, aspartamo, conservantes certificados para la industria alimentaria.',
        'product2-title': 'Aromas y Esencias',
        'product2-description': 'Amplia selección de aromas para bebidas, confitería y productos lácteos.',
        'product3-title': 'Cosméticos',
        'product3-description': 'Nuevas soluciones cosméticas para clientes industriales.',
        'product4-title': 'Embalajes',
        'product4-description': 'Soluciones de embalaje conformes con las normas para la industria agroalimentaria.',
        'btn-see-more': 'Ver Más',
        
        // Why Choose
        'why-subtitle': 'Por Qué Elegirnos',
        'why-title': 'Su Tranquilidad',
        'why1-title': 'Productos Certificados',
        'why1-text': 'Conformes con las normas ISO, HACCP, FDA con trazabilidad completa',
        'why2-title': 'Precios Competitivos',
        'why2-text': 'Tarifas estables gracias a nuestras asociaciones con centrales de compra',
        'why3-title': 'Entrega Confiable',
        'why3-text': 'Suministro continuo para evitar interrupciones de producción',
        'why4-title': 'Transparencia',
        'why4-text': 'Eficiencia, transparencia y confiabilidad en el corazón de nuestras relaciones',
        
        // CTA
        'cta-title': '¿Listo para Optimizar su Suministro?',
        'cta-text': 'Contáctenos hoy para discutir sus necesidades',
        'btn-contact': 'Contáctenos',
        'btn-products': 'Ver Productos',
        
        // Footer
        'footer-description': 'Su socio de confianza en suministro industrial. Mejore su negocio con Optima Trade.',
        'footer-nav-title': 'Navegación',
        'footer-presence-title': 'Nuestra Presencia',
        'footer-contact-title': 'Contacto',
        'footer-hours': 'Lun-Vie: 8am-5pm',
        'footer-rights': 'Todos los derechos reservados',
        'country-cameroon': 'Camerún',
        'country-ivory': 'Costa de Marfil',
        'country-mali': 'Malí',
        'country-senegal': 'Senegal',
        'country-congo': 'Congo'
    }
};

// ==========================================
// NOTIFICATION SYSTÈME
// ==========================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #64C2C2, #2E7D7D)' : 'linear-gradient(135deg, #ff4444, #cc0000)'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease;
        max-width: 400px;
        font-size: 1rem;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}" style="font-size: 1.5rem;"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Ajouter l'animation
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
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Retirer après 5 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// ==========================================
// FONCTION DE CHANGEMENT DE LANGUE
// ==========================================

function changeLanguage(lang) {
    // Sauvegarder la préférence dans localStorage
    localStorage.setItem('selectedLanguage', lang);
    
    // Mettre à jour les boutons de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Appliquer les traductions
    const dict = translations[lang];
    if (!dict) return;
    
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (dict[key]) {
            // Pour les inputs et textareas, changer le placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = dict[key];
            } else {
                element.textContent = dict[key];
            }
        }
    });
    
    // Notification de changement de langue
    showNotification(
        lang === 'fr' ? 'Langue changée en Français' :
        lang === 'en' ? 'Language changed to English' :
        'Idioma cambiado a Español',
        'success'
    );
}

// ==========================================
// INITIALISATION AU CHARGEMENT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Récupérer la langue sauvegardée (par défaut: français)
    const savedLang = localStorage.getItem('selectedLanguage') || 'fr';
    
    // Attendre que tous les éléments soient chargés
    setTimeout(() => {
        changeLanguage(savedLang);
    }, 100);
    
    // Mettre à jour l'année dans le footer
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Animation des compteurs
    animateCounters();
});

// ==========================================
// ANIMATION DES COMPTEURS
// ==========================================

function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number span');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                
                if (!isNaN(number) && !element.dataset.animated) {
                    element.dataset.animated = 'true';
                    animateNumber(element, 0, number, 2000);
                }
                
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// NAVIGATION MOBILE
// ==========================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (navToggle) {
            navToggle.classList.remove('active');
        }
    });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// INTERSECTION OBSERVER ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Éléments à animer
const animatedElements = document.querySelectorAll(`
    .about-card-horizontal,
    .product-card,
    .why-item,
    .product-showcase-item
`);

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ==========================================
// PARALLAX EFFECT
// ==========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.setAttribute('aria-label', 'Scroll to top');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #64C2C2, #2E7D7D);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(100, 194, 194, 0.4);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-5px)';
        button.style.boxShadow = '0 6px 20px rgba(100, 194, 194, 0.5)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 4px 15px rgba(100, 194, 194, 0.4)';
    });
    
    document.body.appendChild(button);
    
    // Afficher/cacher selon le scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
}

createScrollToTopButton();

console.log('✅ Script Index chargé - Gestion des langues active');