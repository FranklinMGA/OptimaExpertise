// =======================
// DICTIONNAIRE COMPLET PAR CLÉ
// =======================

const translations = {
    fr: {
        "nav-home": "Accueil",
        "nav-about": "À Propos",
        "nav-products": "Produits",
        "nav-services": "Services",
        "nav-certifications": "Certifications",
        "nav-contact": "Contact",
        "btn-quote": "Demander un Devis",

        "hero-badge": "Parlons Affaires",
        "hero-title1": "Besoin d'un Devis ?",
        "hero-title2": "Contactez-Nous",
        "hero-sub": "Une question, une demande de devis ou un besoin spécifique ? Nous sommes à votre écoute",

        "process-sub": "Notre Processus",
        "process-title": "Comment Nous Travaillons Avec Vous",
        "process-desc": "Un processus simple et efficace pour répondre à vos besoins d'approvisionnement",

        "step1-title": "Premier Contact",
        "step1-desc": "Vous nous contactez par téléphone, email ou via notre formulaire pour nous exposer vos besoins",

        "step2-title": "Analyse des Besoins",
        "step2-desc": "Notre équipe analyse vos besoins spécifiques : volumes, qualité, certifications requises, délais",

        "step3-title": "Sourcing & Négociation",
        "step3-desc": "Nous identifions les meilleurs fournisseurs et négocions les conditions optimales pour vous",

        "step4-title": "Proposition & Devis",
        "step4-desc": "Vous recevez une proposition détaillée avec prix, spécifications techniques et délais de livraison",

        "step5-title": "Validation & Commande",
        "step5-desc": "Après votre validation, nous lançons la commande auprès de nos fournisseurs certifiés",

        "step6-title": "Suivi Logistique",
        "step6-desc": "Nous assurons le suivi complet : transport, douane, documentation et contrôle qualité",

        "contact-title": "Nos Coordonnées",
        "contact-desc": "Notre équipe est à votre disposition pour vous proposer les meilleures solutions d'approvisionnement.",

        "contact-address": "Adresse",
        "contact-phone": "Téléphone / WhatsApp",
        "contact-email": "Email",
        "contact-hours": "Horaires d'Ouverture",
        "contact-hours-value": "Lundi – Vendredi<br>8h00 à 17h00",

        "contact-response": "Nous répondons à toutes les demandes sous 24 à 48 heures.",

        "form-title": "Envoyez-nous un Message",
        "form-name": "Nom Complet *",
        "form-email": "Email *",
        "form-phone": "Téléphone",
        "form-company": "Entreprise *",
        "form-subject": "Sujet",
        "form-select": "Sélectionnez un sujet",
        "form-devis": "Demande de Devis",
        "form-info": "Information Produit",
        "form-partnership": "Partenariat",
        "form-other": "Autre",
        "form-message": "Message *",
        "form-send": "Envoyer le Message",

        "map-sub": "Notre Présence Internationale",
        "map-title": "Où Nous Trouver",

        "country-cm": "Cameroun",
        "country-ci": "Côte d'Ivoire",
        "country-hq": "Siège Social",
        "country-active": "Clients actifs",

        "cta-title": "Prêt à Démarrer ?",
        "cta-desc": "Rejoignez les nombreuses entreprises qui nous font confiance pour leur approvisionnement",

        "footer-rights": "Tous droits réservés"
    },

    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-products": "Products",
        "nav-services": "Services",
        "nav-certifications": "Certifications",
        "nav-contact": "Contact",
        "btn-quote": "Request a Quote",

        "hero-badge": "Let's Talk Business",
        "hero-title1": "Need a Quote?",
        "hero-title2": "Contact Us",
        "hero-sub": "A question or a specific need? We are here to help",

        "process-sub": "Our Process",
        "process-title": "How We Work With You",
        "process-desc": "A simple and efficient process",

        "step1-title": "First Contact",
        "step2-title": "Needs Analysis",
        "step3-title": "Sourcing & Negotiation",
        "step4-title": "Proposal & Quote",
        "step5-title": "Validation & Order",
        "step6-title": "Logistics Monitoring",

        "contact-title": "Our Contact Details",
        "contact-address": "Address",
        "contact-phone": "Phone / WhatsApp",
        "contact-hours": "Opening Hours",

        "form-title": "Send Us a Message",
        "form-name": "Full Name *",
        "form-company": "Company *",
        "form-send": "Send Message",

        "map-title": "Where to Find Us",

        "cta-title": "Ready to Start?",
        "cta-desc": "Join the many companies that trust us",

        "footer-rights": "All rights reserved"
    },

    es: {
        "nav-home": "Inicio",
        "nav-about": "Sobre Nosotros",
        "nav-products": "Productos",
        "nav-services": "Servicios",
        "nav-contact": "Contacto",

        "hero-badge": "Hablemos de Negocios",
        "hero-title1": "¿Necesita una Cotización?",
        "hero-title2": "Contáctenos",

        "process-title": "Cómo Trabajamos",

        "step1-title": "Primer Contacto",
        "step2-title": "Análisis de Necesidades",

        "contact-title": "Nuestros Contactos",

        "form-title": "Envíanos un Mensaje",
        "form-send": "Enviar Mensaje",

        "cta-title": "¿Listo para empezar?",

        "footer-rights": "Todos los derechos reservados"
    }
};

// =======================
// CHANGEMENT DE LANGUE
// =======================

function changeLanguage(lang) {
    localStorage.setItem("lang", lang);

    // bouton actif
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    translatePage(lang);
}

// =======================
// TRADUCTION PAR CLE (ROBUSTE)
// =======================

function translatePage(lang) {
    const dict = translations[lang];

    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");

        if (dict && dict[key]) {
            el.innerHTML = dict[key]; // innerHTML pour gérer <br>
        }
    });
}

// =======================
// INIT
// =======================

document.addEventListener("DOMContentLoaded", () => {
    const lang = localStorage.getItem("lang") || "fr";
    changeLanguage(lang);
});

// =======================
// NAV MOBILE
// =======================

document.getElementById('navToggle')?.addEventListener('click', function() {
    document.getElementById('navMenu').classList.toggle('active');
});