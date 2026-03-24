// ==========================================
// OPTIMA TRADE - PRODUCTS PAGE
// Gestion des langues et interactions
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
        'hero-badge': 'Notre Catalogue',
        'hero-title-1': 'Découvrez Notre',
        'hero-title-2': 'Gamme de Produits',
        'hero-subtitle': 'Large gamme d\'intrants pour l\'industrie agroalimentaire',

        // Catégories overview
        'product-cat-title': 'Catégories de Produits',
        'prod-cat-food': 'Alimentaire',
        'prod-cat-food-desc': 'Alcools alimentaires, ingrédients et applications agroalimentaires.',
        'prod-cat-spirits': 'Spiritueux en Vrac',
        'prod-cat-spirits-desc': 'Whisky, cognac, brandy, gin, rhum et autres spiritueux.',
        'prod-cat-app': 'Applications Industrielles',
        'prod-cat-app-desc': 'Solutions techniques pour industries alimentaires et chimiques.',

        // Section catalogue
        'products-full-subtitle': 'Notre Catalogue',
        'products-full-title': 'Produits de Qualité Certifiée',
        'products-full-description': 'Tous nos produits proviennent de fournisseurs certifiés, avec traçabilité complète et conformité aux normes internationales.',

        // Catégorie Alimentaire
        'category-alimentaire-title': 'ALIMENTAIRE',
        'category-alimentaire-desc': 'Solutions complètes pour l\'industrie agroalimentaire',

        // Sous-catégorie Alcool Neutre
        'subcategory-alcool-neutre': 'Alcool Neutre',
        'subcategory-alcool-neutre-desc': 'Gamme complète d\'alcools neutres de haute qualité pour l\'industrie alimentaire et les spiritueux.',

        // Produit 1 - Alcool Bio
        'product-alcool-bio-title': 'Alcool Biologique',
        'product-alcool-bio-desc': 'Alcool éthylique bio certifié, idéal pour les produits alimentaires biologiques et les boissons premium.',
        'product-alcool-bio-li1': 'Certification bio UE',
        'product-alcool-bio-li2': 'Sans OGM',
        'product-alcool-bio-li3': 'Pureté 96% vol',
        'product-alcool-bio-li4': 'Origine tracée',
        'product-alcool-bio-tag': 'BIO',

        // Produit 2 - Alcool Extra Neutre
        'product-alcool-extra-title': 'Alcool Extra Neutre',
        'product-alcool-extra-desc': 'Qualité premium, pureté exceptionnelle pour applications alimentaires exigeantes.',
        'product-alcool-extra-li1': 'Pureté 96.5% vol',
        'product-alcool-extra-li2': 'Goût neutre garanti',
        'product-alcool-extra-li3': 'Normes ISO certifiées',
        'product-alcool-extra-li4': 'Disponible en vrac',
        'product-alcool-extra-tag': 'PREMIUM',

        // Produit 3 - Alcool Canne
        'product-alcool-canne-title': 'Alcool de Canne à Sucre',
        'product-alcool-canne-desc': 'Alcool naturel issu de canne à sucre, goût légèrement sucré et profil aromatique unique.',
        'product-alcool-canne-li1': '100% canne à sucre',
        'product-alcool-canne-li2': 'Profil aromatique unique',
        'product-alcool-canne-li3': 'Certifications qualité',
        'product-alcool-canne-li4': 'Origine Amérique du Sud',

        // Produit 4 - Alcool Grain
        'product-alcool-grain-title': 'Alcool de Grain',
        'product-alcool-grain-desc': 'Alcool de céréales premium pour spiritueux et applications alimentaires de haute qualité.',
        'product-alcool-grain-li1': 'Blé, maïs, seigle',
        'product-alcool-grain-li2': 'Qualité alimentaire',
        'product-alcool-grain-li3': 'Profil aromatique doux',
        'product-alcool-grain-li4': 'Stock permanent',

        // Produit 5 - Alcool Raisin
        'product-alcool-raisin-title': 'Alcool de Raisin',
        'product-alcool-raisin-desc': 'Alcool de vin premium, idéal pour les spiritueux nobles et applications haut de gamme.',
        'product-alcool-raisin-li1': 'Origine viticole',
        'product-alcool-raisin-li2': 'Caractère fruité',
        'product-alcool-raisin-li3': 'Qualité distillerie',
        'product-alcool-raisin-li4': 'Certificats d\'origine',

        // Produit 6 - Alcool Betterave
        'product-alcool-betterave-title': 'Alcool de Betterave',
        'product-alcool-betterave-desc': 'Alcool neutre de betterave sucrière, production européenne de qualité constante.',
        'product-alcool-betterave-li1': 'Origine Europe',
        'product-alcool-betterave-li2': 'Neutralité parfaite',
        'product-alcool-betterave-li3': 'Production durable',
        'product-alcool-betterave-li4': 'Prix compétitif',

        // Sous-catégorie Spiritueux
        'subcategory-spiritueux': 'Spiritueux en Vrac',
        'subcategory-spiritueux-desc': 'Spiritueux premium pour embouteilleurs : whisky, cognac, rhum, gin et plus encore.',

        // Produit 7 - Whisky
        'product-whisky-title': 'Whisky en Vrac',
        'product-whisky-desc': 'Whisky premium pour embouteilleurs et marques de spiritueux, différentes origines disponibles.',
        'product-whisky-li1': 'Scotch, Bourbon, Irish',
        'product-whisky-li2': 'Différents âges disponibles',
        'product-whisky-li3': 'Fûts ou citernes',
        'product-whisky-li4': 'Certificats d\'origine',

        // Produit 8 - Brandy
        'product-brandy-title': 'Brandy',
        'product-brandy-desc': 'Eau-de-vie de vin de qualité, différentes origines et profils aromatiques riches.',
        'product-brandy-li1': 'Brandy français, espagnol',
        'product-brandy-li2': 'VSOP, XO disponibles',
        'product-brandy-li3': 'Profils aromatiques riches',
        'product-brandy-li4': 'Disponible en vrac',

        // Produit 9 - Cognac
        'product-cognac-title': 'Cognac',
        'product-cognac-desc': 'Cognac authentique de la région de Cognac, France, qualité premium garantie.',
        'product-cognac-li1': 'VS, VSOP, XO',
        'product-cognac-li2': 'AOC Cognac garantie',
        'product-cognac-li3': 'Qualité premium',
        'product-cognac-li4': 'Livraison sécurisée',
        'product-cognac-tag': 'PREMIUM',

        // Produit 10 - Armagnac
        'product-armagnac-title': 'Armagnac',
        'product-armagnac-desc': 'Eau-de-vie de Gascogne, caractère unique et authentique, terroir d\'exception.',
        'product-armagnac-li1': 'AOC Armagnac',
        'product-armagnac-li2': 'Différents millésimes',
        'product-armagnac-li3': 'Terroir authentique',
        'product-armagnac-li4': 'Vrac ou fûts',

        // Produit 11 - Rhum
        'product-rhum-title': 'Rhum',
        'product-rhum-desc': 'Rhum agricole et traditionnel, origine Caraïbes et Amérique du Sud, volumes importants.',
        'product-rhum-li1': 'Rhum blanc, ambré, vieux',
        'product-rhum-li2': 'Agricole ou traditionnel',
        'product-rhum-li3': 'Origines multiples',
        'product-rhum-li4': 'Volumes importants disponibles',

        // Produit 12 - Gin
        'product-gin-title': 'Gin',
        'product-gin-desc': 'Gin London Dry et autres styles pour embouteilleurs, botaniques de qualité.',
        'product-gin-li1': 'London Dry, Plymouth, Old Tom',
        'product-gin-li2': 'Botaniques de qualité',
        'product-gin-li3': 'Personnalisation possible',
        'product-gin-li4': 'Disponible en vrac',

        // Produit 13 - Vin de Malt
        'product-malt-title': 'Vin de Malt',
        'product-malt-desc': 'Base pour whisky et spiritueux de malt, qualité distillerie professionnelle.',
        'product-malt-li1': 'Base neutre de malt',
        'product-malt-li2': 'Qualité distillerie',
        'product-malt-li3': 'Origine UK/Europe',
        'product-malt-li4': 'Citernes disponibles',

        // Produit 14 - Tequila
        'product-tequila-title': 'Tequila',
        'product-tequila-desc': 'Tequila 100% agave, origine Jalisco, Mexique, certification NOM authentique.',
        'product-tequila-li1': 'Blanco, Reposado, Añejo',
        'product-tequila-li2': '100% agave bleu',
        'product-tequila-li3': 'Certification NOM',
        'product-tequila-li4': 'Vrac pour embouteilleurs',
        'product-tequila-tag': 'MEXIQUE',

        // Produit 15 - Vodka
        'product-vodka-title': 'Vodka',
        'product-vodka-desc': 'Vodka premium ultra-pure, différentes origines et méthodes de distillation.',
        'product-vodka-li1': 'Triple distillation',
        'product-vodka-li2': 'Pureté exceptionnelle',
        'product-vodka-li3': 'Origine Europe de l\'Est',
        'product-vodka-li4': 'Personnalisation possible',

        // Sous-catégorie Applications
        'subcategory-applications': 'Applications Industrielles',
        'subcategory-applications-desc': 'Solutions techniques spécialisées pour industries alimentaires, pharmaceutiques et cosmétiques.',

        // Produit 16 - Vinaigre
        'product-vinaigre-title': 'Alcool pour Vinaigre',
        'product-vinaigre-desc': 'Alcool spécialement adapté à la production de vinaigre de qualité alimentaire.',
        'product-vinaigre-li1': 'Pureté optimale pour fermentation',
        'product-vinaigre-li2': 'Origines variées (vin, céréales)',
        'product-vinaigre-li3': 'Certificats alimentaires',
        'product-vinaigre-li4': 'Livraison citerne ou IBC',

        // Produit 17 - Aromatisants
        'product-aromatisants-title': 'Agents Aromatisants',
        'product-aromatisants-desc': 'Alcool support pour arômes alimentaires et boissons, neutralité parfaite garantie.',
        'product-aromatisants-li1': 'Neutre, sans goût résiduel',
        'product-aromatisants-li2': 'Compatible tous arômes',
        'product-aromatisants-li3': 'Qualité pharmaceutique disponible',
        'product-aromatisants-li4': 'Traçabilité complète',

        // Produit 18 - Confiserie
        'product-confiserie-title': 'Alcool pour Confiserie',
        'product-confiserie-desc': 'Alcool alimentaire pour chocolats, bonbons et produits de confiserie fine.',
        'product-confiserie-li1': 'Grade confiserie',
        'product-confiserie-li2': 'Sans résidu',
        'product-confiserie-li3': 'Normes alimentaires strictes',
        'product-confiserie-li4': 'Conditionnement adapté',

        // Produit 19 - Pharma
        'product-pharma-title': 'Alcool Pharmaceutique',
        'product-pharma-desc': 'Éthanol de qualité pharmaceutique pour teintures, extraits et préparations médicinales.',
        'product-pharma-li1': 'Grade pharmacopée',
        'product-pharma-li2': 'Certificats Ph. Eur.',
        'product-pharma-li3': 'Traçabilité batch',
        'product-pharma-li4': 'Analyses complètes',
        'product-pharma-tag': 'PHARMA',

        // Produit 20 - Cosmétique
        'product-cosmetique-title': 'Alcool pour Cosmétique',
        'product-cosmetique-desc': 'Éthanol cosmétique pour parfums, lotions et produits de soins personnels.',
        'product-cosmetique-li1': 'Grade cosmétique',
        'product-cosmetique-li2': 'Conformité REACH',
        'product-cosmetique-li3': 'Bio disponible',
        'product-cosmetique-li4': 'Dossiers réglementaires complets',

        // Produit 21 - Technique
        'product-technique-title': 'Alcool Technique',
        'product-technique-desc': 'Alcool pour applications industrielles, nettoyage et processus techniques.',
        'product-technique-li1': 'Différentes puretés',
        'product-technique-li2': 'Volume industriel',
        'product-technique-li3': 'Prix compétitif',
        'product-technique-li4': 'Livraison flexible',

        // Certifications
        'cert-title': 'Certifications et Conformité',
        'cert-text': 'Tous nos produits sont certifiés et conformes aux normes:',
        'cert-btn': 'Voir Toutes les Certifications',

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
        'btn-quote': 'Request a Quote',

        // Hero
        'hero-badge': 'Our Catalog',
        'hero-title-1': 'Discover Our',
        'hero-title-2': 'Product Range',
        'hero-subtitle': 'Wide range of inputs for the agri-food industry',

        // Catégories overview
        'product-cat-title': 'Product Categories',
        'prod-cat-food': 'Food',
        'prod-cat-food-desc': 'Food alcohols, ingredients and agri-food applications.',
        'prod-cat-spirits': 'Bulk Spirits',
        'prod-cat-spirits-desc': 'Whisky, cognac, brandy, gin, rum and other spirits.',
        'prod-cat-app': 'Industrial Applications',
        'prod-cat-app-desc': 'Technical solutions for food and chemical industries.',

        // Section catalogue
        'products-full-subtitle': 'Our Catalog',
        'products-full-title': 'Certified Quality Products',
        'products-full-description': 'All our products come from certified suppliers, with complete traceability and compliance with international standards.',

        // Catégorie Alimentaire
        'category-alimentaire-title': 'FOOD',
        'category-alimentaire-desc': 'Complete solutions for the agri-food industry',

        // Sous-catégorie Alcool Neutre
        'subcategory-alcool-neutre': 'Neutral Alcohol',
        'subcategory-alcool-neutre-desc': 'Complete range of high quality neutral alcohols for the food industry and spirits.',

        // Produit 1
        'product-alcool-bio-title': 'Organic Alcohol',
        'product-alcool-bio-desc': 'Certified organic ethyl alcohol, ideal for organic food products and premium beverages.',
        'product-alcool-bio-li1': 'EU organic certification',
        'product-alcool-bio-li2': 'GMO-free',
        'product-alcool-bio-li3': '96% vol purity',
        'product-alcool-bio-li4': 'Traced origin',
        'product-alcool-bio-tag': 'ORGANIC',

        // Produit 2
        'product-alcool-extra-title': 'Extra Neutral Alcohol',
        'product-alcool-extra-desc': 'Premium quality, exceptional purity for demanding food applications.',
        'product-alcool-extra-li1': '96.5% vol purity',
        'product-alcool-extra-li2': 'Guaranteed neutral taste',
        'product-alcool-extra-li3': 'ISO certified standards',
        'product-alcool-extra-li4': 'Available in bulk',
        'product-alcool-extra-tag': 'PREMIUM',

        // Produit 3
        'product-alcool-canne-title': 'Sugar Cane Alcohol',
        'product-alcool-canne-desc': 'Natural alcohol from sugar cane, slightly sweet taste and unique aromatic profile.',
        'product-alcool-canne-li1': '100% sugar cane',
        'product-alcool-canne-li2': 'Unique aromatic profile',
        'product-alcool-canne-li3': 'Quality certifications',
        'product-alcool-canne-li4': 'South American origin',

        // Produit 4
        'product-alcool-grain-title': 'Grain Alcohol',
        'product-alcool-grain-desc': 'Premium grain alcohol for spirits and high quality food applications.',
        'product-alcool-grain-li1': 'Wheat, corn, rye',
        'product-alcool-grain-li2': 'Food quality',
        'product-alcool-grain-li3': 'Soft aromatic profile',
        'product-alcool-grain-li4': 'Permanent stock',

        // Produit 5
        'product-alcool-raisin-title': 'Grape Alcohol',
        'product-alcool-raisin-desc': 'Premium wine alcohol, ideal for noble spirits and high-end applications.',
        'product-alcool-raisin-li1': 'Wine origin',
        'product-alcool-raisin-li2': 'Fruity character',
        'product-alcool-raisin-li3': 'Distillery quality',
        'product-alcool-raisin-li4': 'Certificates of origin',

        // Produit 6
        'product-alcool-betterave-title': 'Beet Alcohol',
        'product-alcool-betterave-desc': 'Neutral alcohol from sugar beet, consistent quality European production.',
        'product-alcool-betterave-li1': 'European origin',
        'product-alcool-betterave-li2': 'Perfect neutrality',
        'product-alcool-betterave-li3': 'Sustainable production',
        'product-alcool-betterave-li4': 'Competitive price',

        // Sous-catégorie Spiritueux
        'subcategory-spiritueux': 'Bulk Spirits',
        'subcategory-spiritueux-desc': 'Premium spirits for bottlers: whisky, cognac, rum, gin and more.',

        // Produit 7
        'product-whisky-title': 'Bulk Whisky',
        'product-whisky-desc': 'Premium whisky for bottlers and spirit brands, different origins available.',
        'product-whisky-li1': 'Scotch, Bourbon, Irish',
        'product-whisky-li2': 'Different ages available',
        'product-whisky-li3': 'Casks or tanks',
        'product-whisky-li4': 'Certificates of origin',

        // Produit 8
        'product-brandy-title': 'Brandy',
        'product-brandy-desc': 'Quality wine brandy, different origins and rich aromatic profiles.',
        'product-brandy-li1': 'French, Spanish brandy',
        'product-brandy-li2': 'VSOP, XO available',
        'product-brandy-li3': 'Rich aromatic profiles',
        'product-brandy-li4': 'Available in bulk',

        // Produit 9
        'product-cognac-title': 'Cognac',
        'product-cognac-desc': 'Authentic cognac from the Cognac region, France, guaranteed premium quality.',
        'product-cognac-li1': 'VS, VSOP, XO',
        'product-cognac-li2': 'AOC Cognac guaranteed',
        'product-cognac-li3': 'Premium quality',
        'product-cognac-li4': 'Secure delivery',
        'product-cognac-tag': 'PREMIUM',

        // Produit 10
        'product-armagnac-title': 'Armagnac',
        'product-armagnac-desc': 'Gascony brandy, unique and authentic character, exceptional terroir.',
        'product-armagnac-li1': 'AOC Armagnac',
        'product-armagnac-li2': 'Different vintages',
        'product-armagnac-li3': 'Authentic terroir',
        'product-armagnac-li4': 'Bulk or casks',

        // Produit 11
        'product-rhum-title': 'Rum',
        'product-rhum-desc': 'Agricultural and traditional rum, Caribbean and South American origin, large volumes.',
        'product-rhum-li1': 'White, amber, aged rum',
        'product-rhum-li2': 'Agricultural or traditional',
        'product-rhum-li3': 'Multiple origins',
        'product-rhum-li4': 'Large volumes available',

        // Produit 12
        'product-gin-title': 'Gin',
        'product-gin-desc': 'London Dry gin and other styles for bottlers, quality botanicals.',
        'product-gin-li1': 'London Dry, Plymouth, Old Tom',
        'product-gin-li2': 'Quality botanicals',
        'product-gin-li3': 'Customization possible',
        'product-gin-li4': 'Available in bulk',

        // Produit 13
        'product-malt-title': 'Malt Wine',
        'product-malt-desc': 'Base for whisky and malt spirits, professional distillery quality.',
        'product-malt-li1': 'Neutral malt base',
        'product-malt-li2': 'Distillery quality',
        'product-malt-li3': 'UK/European origin',
        'product-malt-li4': 'Tanks available',

        // Produit 14
        'product-tequila-title': 'Tequila',
        'product-tequila-desc': '100% agave tequila, Jalisco origin, Mexico, authentic NOM certification.',
        'product-tequila-li1': 'Blanco, Reposado, Añejo',
        'product-tequila-li2': '100% blue agave',
        'product-tequila-li3': 'NOM certification',
        'product-tequila-li4': 'Bulk for bottlers',
        'product-tequila-tag': 'MEXICO',

        // Produit 15
        'product-vodka-title': 'Vodka',
        'product-vodka-desc': 'Ultra-pure premium vodka, different origins and distillation methods.',
        'product-vodka-li1': 'Triple distillation',
        'product-vodka-li2': 'Exceptional purity',
        'product-vodka-li3': 'Eastern European origin',
        'product-vodka-li4': 'Customization possible',

        // Sous-catégorie Applications
        'subcategory-applications': 'Industrial Applications',
        'subcategory-applications-desc': 'Specialized technical solutions for food, pharmaceutical and cosmetic industries.',

        // Produit 16
        'product-vinaigre-title': 'Vinegar Alcohol',
        'product-vinaigre-desc': 'Alcohol specially adapted for quality food vinegar production.',
        'product-vinaigre-li1': 'Optimal purity for fermentation',
        'product-vinaigre-li2': 'Various origins (wine, cereals)',
        'product-vinaigre-li3': 'Food certificates',
        'product-vinaigre-li4': 'Tank or IBC delivery',

        // Produit 17
        'product-aromatisants-title': 'Flavoring Agents',
        'product-aromatisants-desc': 'Carrier alcohol for food flavors and beverages, guaranteed perfect neutrality.',
        'product-aromatisants-li1': 'Neutral, no residual taste',
        'product-aromatisants-li2': 'Compatible with all flavors',
        'product-aromatisants-li3': 'Pharmaceutical quality available',
        'product-aromatisants-li4': 'Complete traceability',

        // Produit 18
        'product-confiserie-title': 'Confectionery Alcohol',
        'product-confiserie-desc': 'Food alcohol for chocolates, candies and fine confectionery products.',
        'product-confiserie-li1': 'Confectionery grade',
        'product-confiserie-li2': 'Residue-free',
        'product-confiserie-li3': 'Strict food standards',
        'product-confiserie-li4': 'Adapted packaging',

        // Produit 19
        'product-pharma-title': 'Pharmaceutical Alcohol',
        'product-pharma-desc': 'Pharmaceutical quality ethanol for tinctures, extracts and medicinal preparations.',
        'product-pharma-li1': 'Pharmacopoeia grade',
        'product-pharma-li2': 'Ph. Eur. certificates',
        'product-pharma-li3': 'Batch traceability',
        'product-pharma-li4': 'Complete analyses',
        'product-pharma-tag': 'PHARMA',

        // Produit 20
        'product-cosmetique-title': 'Cosmetic Alcohol',
        'product-cosmetique-desc': 'Cosmetic ethanol for perfumes, lotions and personal care products.',
        'product-cosmetique-li1': 'Cosmetic grade',
        'product-cosmetique-li2': 'REACH compliance',
        'product-cosmetique-li3': 'Organic available',
        'product-cosmetique-li4': 'Complete regulatory files',

        // Produit 21
        'product-technique-title': 'Technical Alcohol',
        'product-technique-desc': 'Alcohol for industrial applications, cleaning and technical processes.',
        'product-technique-li1': 'Different purities',
        'product-technique-li2': 'Industrial volume',
        'product-technique-li3': 'Competitive price',
        'product-technique-li4': 'Flexible delivery',

        // Certifications
        'cert-title': 'Certifications and Compliance',
        'cert-text': 'All our products are certified and compliant with standards:',
        'cert-btn': 'See All Certifications',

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
        'hero-badge': 'Nuestro Catálogo',
        'hero-title-1': 'Descubra Nuestra',
        'hero-title-2': 'Gama de Productos',
        'hero-subtitle': 'Amplia gama de insumos para la industria agroalimentaria',

        // Catégories overview
        'product-cat-title': 'Categorías de Productos',
        'prod-cat-food': 'Alimentario',
        'prod-cat-food-desc': 'Alcoholes alimentarios, ingredientes y aplicaciones agroalimentarias.',
        'prod-cat-spirits': 'Espirituosos a Granel',
        'prod-cat-spirits-desc': 'Whisky, cognac, brandy, gin, ron y otros espirituosos.',
        'prod-cat-app': 'Aplicaciones Industriales',
        'prod-cat-app-desc': 'Soluciones técnicas para industrias alimentarias y químicas.',

        // Section catalogue
        'products-full-subtitle': 'Nuestro Catálogo',
        'products-full-title': 'Productos de Calidad Certificada',
        'products-full-description': 'Todos nuestros productos provienen de proveedores certificados, con trazabilidad completa y cumplimiento de normas internacionales.',

        // Catégorie Alimentaire
        'category-alimentaire-title': 'ALIMENTARIO',
        'category-alimentaire-desc': 'Soluciones completas para la industria agroalimentaria',

        // Sous-catégorie Alcool Neutre
        'subcategory-alcool-neutre': 'Alcohol Neutro',
        'subcategory-alcool-neutre-desc': 'Gama completa de alcoholes neutros de alta calidad para la industria alimentaria y los espirituosos.',

        // Produit 1
        'product-alcool-bio-title': 'Alcohol Orgánico',
        'product-alcool-bio-desc': 'Alcohol etílico orgánico certificado, ideal para productos alimenticios orgánicos y bebidas premium.',
        'product-alcool-bio-li1': 'Certificación orgánica UE',
        'product-alcool-bio-li2': 'Sin OGM',
        'product-alcool-bio-li3': 'Pureza 96% vol',
        'product-alcool-bio-li4': 'Origen trazado',
        'product-alcool-bio-tag': 'BIO',

        // Produit 2
        'product-alcool-extra-title': 'Alcohol Extra Neutro',
        'product-alcool-extra-desc': 'Calidad premium, pureza excepcional para aplicaciones alimentarias exigentes.',
        'product-alcool-extra-li1': 'Pureza 96.5% vol',
        'product-alcool-extra-li2': 'Sabor neutro garantizado',
        'product-alcool-extra-li3': 'Normas ISO certificadas',
        'product-alcool-extra-li4': 'Disponible a granel',
        'product-alcool-extra-tag': 'PREMIUM',

        // Produit 3
        'product-alcool-canne-title': 'Alcohol de Caña de Azúcar',
        'product-alcool-canne-desc': 'Alcohol natural de caña de azúcar, sabor ligeramente dulce y perfil aromático único.',
        'product-alcool-canne-li1': '100% caña de azúcar',
        'product-alcool-canne-li2': 'Perfil aromático único',
        'product-alcool-canne-li3': 'Certificaciones de calidad',
        'product-alcool-canne-li4': 'Origen Sudamérica',

        // Produit 4
        'product-alcool-grain-title': 'Alcohol de Grano',
        'product-alcool-grain-desc': 'Alcohol de grano premium para espirituosos y aplicaciones alimentarias de alta calidad.',
        'product-alcool-grain-li1': 'Trigo, maíz, centeno',
        'product-alcool-grain-li2': 'Calidad alimentaria',
        'product-alcool-grain-li3': 'Perfil aromático suave',
        'product-alcool-grain-li4': 'Stock permanente',

        // Produit 5
        'product-alcool-raisin-title': 'Alcohol de Uva',
        'product-alcool-raisin-desc': 'Alcohol de vino premium, ideal para espirituosos nobles y aplicaciones de alta gama.',
        'product-alcool-raisin-li1': 'Origen vitícola',
        'product-alcool-raisin-li2': 'Carácter afrutado',
        'product-alcool-raisin-li3': 'Calidad destilería',
        'product-alcool-raisin-li4': 'Certificados de origen',

        // Produit 6
        'product-alcool-betterave-title': 'Alcohol de Remolacha',
        'product-alcool-betterave-desc': 'Alcohol neutro de remolacha azucarera, producción europea de calidad constante.',
        'product-alcool-betterave-li1': 'Origen Europa',
        'product-alcool-betterave-li2': 'Neutralidad perfecta',
        'product-alcool-betterave-li3': 'Producción sostenible',
        'product-alcool-betterave-li4': 'Precio competitivo',

        // Sous-catégorie Spiritueux
        'subcategory-spiritueux': 'Espirituosos a Granel',
        'subcategory-spiritueux-desc': 'Espirituosos premium para embotelladores: whisky, cognac, ron, gin y más.',

        // Produit 7
        'product-whisky-title': 'Whisky a Granel',
        'product-whisky-desc': 'Whisky premium para embotelladores y marcas de espirituosos, diferentes orígenes disponibles.',
        'product-whisky-li1': 'Scotch, Bourbon, Irish',
        'product-whisky-li2': 'Diferentes edades disponibles',
        'product-whisky-li3': 'Barricas o cisternas',
        'product-whisky-li4': 'Certificados de origen',

        // Produit 8
        'product-brandy-title': 'Brandy',
        'product-brandy-desc': 'Brandy de vino de calidad, diferentes orígenes y perfiles aromáticos ricos.',
        'product-brandy-li1': 'Brandy francés, español',
        'product-brandy-li2': 'VSOP, XO disponibles',
        'product-brandy-li3': 'Perfiles aromáticos ricos',
        'product-brandy-li4': 'Disponible a granel',

        // Produit 9
        'product-cognac-title': 'Cognac',
        'product-cognac-desc': 'Cognac auténtico de la región de Cognac, Francia, calidad premium garantizada.',
        'product-cognac-li1': 'VS, VSOP, XO',
        'product-cognac-li2': 'AOC Cognac garantizada',
        'product-cognac-li3': 'Calidad premium',
        'product-cognac-li4': 'Entrega segura',
        'product-cognac-tag': 'PREMIUM',

        // Produit 10
        'product-armagnac-title': 'Armagnac',
        'product-armagnac-desc': 'Aguardiente de Gascuña, carácter único y auténtico, terroir excepcional.',
        'product-armagnac-li1': 'AOC Armagnac',
        'product-armagnac-li2': 'Diferentes añadas',
        'product-armagnac-li3': 'Terroir auténtico',
        'product-armagnac-li4': 'Granel o barricas',

        // Produit 11
        'product-rhum-title': 'Ron',
        'product-rhum-desc': 'Ron agrícola y tradicional, origen Caribe y América del Sur, grandes volúmenes.',
        'product-rhum-li1': 'Ron blanco, ámbar, añejo',
        'product-rhum-li2': 'Agrícola o tradicional',
        'product-rhum-li3': 'Múltiples orígenes',
        'product-rhum-li4': 'Grandes volúmenes disponibles',

        // Produit 12
        'product-gin-title': 'Gin',
        'product-gin-desc': 'Gin London Dry y otros estilos para embotelladores, botánicos de calidad.',
        'product-gin-li1': 'London Dry, Plymouth, Old Tom',
        'product-gin-li2': 'Botánicos de calidad',
        'product-gin-li3': 'Personalización posible',
        'product-gin-li4': 'Disponible a granel',

        // Produit 13
        'product-malt-title': 'Vino de Malta',
        'product-malt-desc': 'Base para whisky y espirituosos de malta, calidad de destilería profesional.',
        'product-malt-li1': 'Base neutra de malta',
        'product-malt-li2': 'Calidad destilería',
        'product-malt-li3': 'Origen UK/Europa',
        'product-malt-li4': 'Cisternas disponibles',

        // Produit 14
        'product-tequila-title': 'Tequila',
        'product-tequila-desc': 'Tequila 100% agave, origen Jalisco, México, certificación NOM auténtica.',
        'product-tequila-li1': 'Blanco, Reposado, Añejo',
        'product-tequila-li2': '100% agave azul',
        'product-tequila-li3': 'Certificación NOM',
        'product-tequila-li4': 'Granel para embotelladores',
        'product-tequila-tag': 'MÉXICO',

        // Produit 15
        'product-vodka-title': 'Vodka',
        'product-vodka-desc': 'Vodka premium ultra puro, diferentes orígenes y métodos de destilación.',
        'product-vodka-li1': 'Triple destilación',
        'product-vodka-li2': 'Pureza excepcional',
        'product-vodka-li3': 'Origen Europa del Este',
        'product-vodka-li4': 'Personalización posible',

        // Sous-catégorie Applications
        'subcategory-applications': 'Aplicaciones Industriales',
        'subcategory-applications-desc': 'Soluciones técnicas especializadas para industrias alimentarias, farmacéuticas y cosméticas.',

        // Produit 16
        'product-vinaigre-title': 'Alcohol para Vinagre',
        'product-vinaigre-desc': 'Alcohol especialmente adaptado para la producción de vinagre alimentario de calidad.',
        'product-vinaigre-li1': 'Pureza óptima para fermentación',
        'product-vinaigre-li2': 'Orígenes variados (vino, cereales)',
        'product-vinaigre-li3': 'Certificados alimentarios',
        'product-vinaigre-li4': 'Entrega en cisterna o IBC',

        // Produit 17
        'product-aromatisants-title': 'Agentes Aromatizantes',
        'product-aromatisants-desc': 'Alcohol portador para sabores alimentarios y bebidas, neutralidad perfecta garantizada.',
        'product-aromatisants-li1': 'Neutro, sin sabor residual',
        'product-aromatisants-li2': 'Compatible con todos los aromas',
        'product-aromatisants-li3': 'Calidad farmacéutica disponible',
        'product-aromatisants-li4': 'Trazabilidad completa',

        // Produit 18
        'product-confiserie-title': 'Alcohol para Confitería',
        'product-confiserie-desc': 'Alcohol alimentario para chocolates, dulces y productos de confitería fina.',
        'product-confiserie-li1': 'Grado confitería',
        'product-confiserie-li2': 'Sin residuo',
        'product-confiserie-li3': 'Normas alimentarias estrictas',
        'product-confiserie-li4': 'Envase adaptado',

        // Produit 19
        'product-pharma-title': 'Alcohol Farmacéutico',
        'product-pharma-desc': 'Etanol de calidad farmacéutica para tinturas, extractos y preparaciones medicinales.',
        'product-pharma-li1': 'Grado farmacopea',
        'product-pharma-li2': 'Certificados Ph. Eur.',
        'product-pharma-li3': 'Trazabilidad por lote',
        'product-pharma-li4': 'Análisis completos',
        'product-pharma-tag': 'FARMA',

        // Produit 20
        'product-cosmetique-title': 'Alcohol para Cosmética',
        'product-cosmetique-desc': 'Etanol cosmético para perfumes, lociones y productos de cuidado personal.',
        'product-cosmetique-li1': 'Grado cosmético',
        'product-cosmetique-li2': 'Conformidad REACH',
        'product-cosmetique-li3': 'Bio disponible',
        'product-cosmetique-li4': 'Expedientes reglamentarios completos',

        // Produit 21
        'product-technique-title': 'Alcohol Técnico',
        'product-technique-desc': 'Alcohol para aplicaciones industriales, limpieza y procesos técnicos.',
        'product-technique-li1': 'Diferentes purezas',
        'product-technique-li2': 'Volumen industrial',
        'product-technique-li3': 'Precio competitivo',
        'product-technique-li4': 'Entrega flexible',

        // Certifications
        'cert-title': 'Certificaciones y Cumplimiento',
        'cert-text': 'Todos nuestros productos están certificados y cumplen con las normas:',
        'cert-btn': 'Ver Todas las Certificaciones',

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
// FONCTION DE CHANGEMENT DE LANGUE
// ==========================================

function changeLanguage(lang) {
    localStorage.setItem('optimaLanguage', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (dict[key]) {
            element.textContent = dict[key];
        }
    });

    console.log(`✅ Langue changée: ${lang}`);
}

// ==========================================
// INITIALISATION AU CHARGEMENT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('optimaLanguage') || 'fr';
    changeLanguage(savedLang);

    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    initAnimations();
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

console.log('✅ Script Index chargé - Gestion des langues active');