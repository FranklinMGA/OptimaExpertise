// ==========================================
// OPTIMA TRADE - SERVICES PAGE
// Gestion des langues et interactions
// ==========================================

// ==========================================
// TRADUCTIONS POUR LA PAGE SERVICES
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
        
        // Page Hero
        'services-page-title': 'Découvrez Nos',
        'services-page-title2': 'Services Experts',
        'services-page-subtitle': 'Solutions complètes pour votre approvisionnement',
        
        // Services Detail Section
        'services-detail-subtitle': 'Ce Que Nous Faisons',
        'services-detail-title': 'Bien Plus Qu\'une Simple Mise en Relation',
        'services-detail-description': 'Notre rôle est d\'optimiser vos achats et de garantir la continuité de votre production.',
        
        // Service 1
        'service1-title': 'Sourcing et Intermédiation',
        'service1-description': 'Identification et sélection des meilleurs fournisseurs à travers nos centrales d\'achat partenaires.',
        'service1-item1': '✓ Réseau étendu de fournisseurs certifiés internationaux',
        'service1-item2': '✓ Vérification rigoureuse de la qualité et conformité',
        'service1-item3': '✓ Comparaison détaillée des offres pour optimiser vos coûts',
        'service1-item4': '✓ Négociation experte en votre nom',
        
        // Service 2
        'service2-title': 'Négociation Groupée',
        'service2-description': 'Mutualisation des volumes pour obtenir des prix plus compétitifs et des conditions plus stables.',
        'service2-item1': '✓ Pouvoir d\'achat optimisé grâce aux volumes groupés',
        'service2-item2': '✓ Tarifs préférentiels négociés avec nos partenaires',
        'service2-item3': '✓ Conditions de paiement flexibles adaptées à vos besoins',
        'service2-item4': '✓ Stabilité des prix garantie sur le long terme',
        
        // Service 3
        'service3-title': 'Suivi Logistique et Qualité',
        'service3-description': 'Assistance complète sur les délais, le transport, les documents de conformité et le contrôle qualité.',
        'service3-item1': '✓ Gestion proactive des délais de livraison',
        'service3-item2': '✓ Organisation du transport international et local',
        'service3-item3': '✓ Préparation documents douaniers et certificats requis',
        'service3-item4': '✓ Contrôle qualité rigoureux à réception',
        
        // Service 4
        'service4-title': 'Conseil en Approvisionnement',
        'service4-description': 'Analyse de vos besoins, planification des achats et accompagnement pour éviter les ruptures de stock.',
        'service4-item1': '✓ Analyse approfondie de vos besoins spécifiques',
        'service4-item2': '✓ Planification stratégique des achats optimisée',
        'service4-item3': '✓ Optimisation de vos niveaux de stocks',
        'service4-item4': '✓ Veille marché et suivi des tendances prix',
        
        // Why Work Section
        'why-work-title': 'Pourquoi Travailler avec OPTIMA TRADE ?',
        'why-work-value1-title': 'Efficacité',
        'why-work-value1-text': 'Processus optimisés pour un approvisionnement rapide et sans accroc. Notre expertise garantit des délais respectés.',
        'why-work-value2-title': 'Transparence',
        'why-work-value2-text': 'Communication claire sur les prix, délais et conditions. Pas de surprises, que de la confiance.',
        'why-work-value3-title': 'Fiabilité',
        'why-work-value3-text': 'Engagement tenu et partenariat sur le long terme. Nous sommes là pour votre réussite durable.',
        
        // CTA Section
        'cta-title': 'Besoin d\'un Partenaire Fiable ?',
        'cta-text': 'Discutons de vos besoins en approvisionnement et trouvons ensemble les meilleures solutions',
        'cta-btn': 'Nous Contacter Maintenant',
        
        // Footer
        'footer-description': 'Votre partenaire de confiance en approvisionnement industriel.',
        'footer-nav-title': 'Navigation',
        'footer-presence-title': 'Notre Présence',
        'footer-contact-title': 'Contact',
        'footer-hours': 'Lun-Ven: 8h-17h',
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
        
        // Page Hero
        'services-page-title': 'Discover Our',
        'services-page-title2': 'Expert Services',
        'services-page-subtitle': 'Complete solutions for your supply',
        
        // Services Detail Section
        'services-detail-subtitle': 'What We Do',
        'services-detail-title': 'Much More Than Simple Connection',
        'services-detail-description': 'Our role is to optimize your purchases and guarantee the continuity of your production.',
        
        // Service 1
        'service1-title': 'Sourcing and Intermediation',
        'service1-description': 'Identification and selection of the best suppliers through our partner purchasing centers.',
        'service1-item1': '✓ Extensive network of certified international suppliers',
        'service1-item2': '✓ Rigorous verification of quality and compliance',
        'service1-item3': '✓ Detailed comparison of offers to optimize your costs',
        'service1-item4': '✓ Expert negotiation on your behalf',
        
        // Service 2
        'service2-title': 'Group Negotiation',
        'service2-description': 'Volume pooling to obtain more competitive prices and more stable conditions.',
        'service2-item1': '✓ Optimized purchasing power through grouped volumes',
        'service2-item2': '✓ Preferential rates negotiated with our partners',
        'service2-item3': '✓ Flexible payment terms adapted to your needs',
        'service2-item4': '✓ Guaranteed price stability over the long term',
        
        // Service 3
        'service3-title': 'Logistics and Quality Tracking',
        'service3-description': 'Complete assistance with deadlines, transport, compliance documents and quality control.',
        'service3-item1': '✓ Proactive management of delivery deadlines',
        'service3-item2': '✓ Organization of international and local transport',
        'service3-item3': '✓ Preparation of customs documents and required certificates',
        'service3-item4': '✓ Rigorous quality control upon receipt',
        
        // Service 4
        'service4-title': 'Supply Consulting',
        'service4-description': 'Analysis of your needs, purchasing planning and support to avoid stock shortages.',
        'service4-item1': '✓ In-depth analysis of your specific needs',
        'service4-item2': '✓ Optimized strategic purchasing planning',
        'service4-item3': '✓ Optimization of your stock levels',
        'service4-item4': '✓ Market monitoring and price trend tracking',
        
        // Why Work Section
        'why-work-title': 'Why Work with OPTIMA TRADE?',
        'why-work-value1-title': 'Efficiency',
        'why-work-value1-text': 'Optimized processes for fast and smooth supply. Our expertise guarantees respected deadlines.',
        'why-work-value2-title': 'Transparency',
        'why-work-value2-text': 'Clear communication on prices, deadlines and conditions. No surprises, only trust.',
        'why-work-value3-title': 'Reliability',
        'why-work-value3-text': 'Commitment kept and long-term partnership. We are here for your sustainable success.',
        
        // CTA Section
        'cta-title': 'Need a Reliable Partner?',
        'cta-text': 'Let\'s discuss your supply needs and find the best solutions together',
        'cta-btn': 'Contact Us Now',
        
        // Footer
        'footer-description': 'Your trusted partner in industrial supply.',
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
        
        // Page Hero
        'services-page-title': 'Descubra Nuestro',
        'services-page-title2': 'Servicios expertos',
        'services-page-subtitle': 'Soluciones completas para su suministro',
        
        // Services Detail Section
        'services-detail-subtitle': 'Lo Que Hacemos',
        'services-detail-title': 'Mucho Más Que Una Simple Conexión',
        'services-detail-description': 'Nuestro papel es optimizar sus compras y garantizar la continuidad de su producción.',
        
        // Service 1
        'service1-title': 'Búsqueda e Intermediación',
        'service1-description': 'Identificación y selección de los mejores proveedores a través de nuestras centrales de compra asociadas.',
        'service1-item1': '✓ Amplia red de proveedores internacionales certificados',
        'service1-item2': '✓ Verificación rigurosa de calidad y cumplimiento',
        'service1-item3': '✓ Comparación detallada de ofertas para optimizar sus costos',
        'service1-item4': '✓ Negociación experta en su nombre',
        
        // Service 2
        'service2-title': 'Negociación Grupal',
        'service2-description': 'Agrupación de volúmenes para obtener precios más competitivos y condiciones más estables.',
        'service2-item1': '✓ Poder de compra optimizado gracias a volúmenes agrupados',
        'service2-item2': '✓ Tarifas preferenciales negociadas con nuestros socios',
        'service2-item3': '✓ Condiciones de pago flexibles adaptadas a sus necesidades',
        'service2-item4': '✓ Estabilidad de precios garantizada a largo plazo',
        
        // Service 3
        'service3-title': 'Seguimiento Logístico y de Calidad',
        'service3-description': 'Asistencia completa con plazos, transporte, documentos de cumplimiento y control de calidad.',
        'service3-item1': '✓ Gestión proactiva de plazos de entrega',
        'service3-item2': '✓ Organización del transporte internacional y local',
        'service3-item3': '✓ Preparación de documentos aduaneros y certificados requeridos',
        'service3-item4': '✓ Control de calidad riguroso a la recepción',
        
        // Service 4
        'service4-title': 'Consultoría de Suministro',
        'service4-description': 'Análisis de sus necesidades, planificación de compras y acompañamiento para evitar escasez.',
        'service4-item1': '✓ Análisis profundo de sus necesidades específicas',
        'service4-item2': '✓ Planificación estratégica de compras optimizada',
        'service4-item3': '✓ Optimización de sus niveles de stock',
        'service4-item4': '✓ Monitoreo de mercado y seguimiento de tendencias de precios',
        
        // Why Work Section
        'why-work-title': '¿Por Qué Trabajar con OPTIMA TRADE?',
        'why-work-value1-title': 'Eficiencia',
        'why-work-value1-text': 'Procesos optimizados para un suministro rápido y sin problemas. Nuestra experiencia garantiza plazos respetados.',
        'why-work-value2-title': 'Transparencia',
        'why-work-value2-text': 'Comunicación clara sobre precios, plazos y condiciones. Sin sorpresas, solo confianza.',
        'why-work-value3-title': 'Confiabilidad',
        'why-work-value3-text': 'Compromiso cumplido y asociación a largo plazo. Estamos aquí para su éxito sostenible.',
        
        // CTA Section
        'cta-title': '¿Necesita un Socio Confiable?',
        'cta-text': 'Discutamos sus necesidades de suministro y encontremos juntos las mejores soluciones',
        'cta-btn': 'Contáctenos Ahora',
        
        // Footer
        'footer-description': 'Su socio de confianza en suministro industrial.',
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
// FONCTION DE CHANGEMENT DE LANGUE
// ==========================================

function changeLanguage(lang) {
    // Sauvegarder la préférence dans localStorage
    localStorage.setItem('optimaLanguage', lang);
    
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
            element.textContent = dict[key];
        }
    });
    
    console.log(`Langue changée: ${lang}`);
}

// ==========================================
// INITIALISATION AU CHARGEMENT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Récupérer la langue sauvegardée (par défaut: français)
    const savedLang = localStorage.getItem('optimaLanguage') || 'fr';
    
    // Appliquer la langue
    changeLanguage(savedLang);
    
    // Initialiser les animations
    initAnimations();
});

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
// INTERSECTION OBSERVER ANIMATIONS
// ==========================================

function initAnimations() {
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
        .service-full,
        .value-card
    `);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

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

console.log('✅ Script Services chargé - Gestion des langues active');