// ==========================================
// OPTIMA TRADE - nav.js
// Gestion partagée de la langue (toutes pages)
// ==========================================

const LANG_KEY = 'optimaLanguage';

// Appelée depuis chaque page avec son propre objet translations
function initNav(translations) {
    // 1. Charger la langue sauvegardée
    const savedLang = localStorage.getItem(LANG_KEY) || 'fr';

    // 2. Appliquer la langue au chargement
    applyLanguage(savedLang, translations);

    // 3. Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // 4. Menu mobile
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link, .btn-nav').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // 5. Année footer
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // 6. Exposer changeLanguage globalement pour les boutons onclick
    window.changeLanguage = function(lang) {
        localStorage.setItem(LANG_KEY, lang);
        applyLanguage(lang, translations);
    };
}

function applyLanguage(lang, translations) {
    const dict = translations[lang];
    if (!dict) return;

    // Mettre à jour les boutons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Traduire tous les éléments data-translate
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (dict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });
}