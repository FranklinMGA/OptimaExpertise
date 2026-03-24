# Site Web Optima Trade

## 🌟 Description

Site web professionnel pour **Optima Trade** - Fournisseur spécialisé en éthanol de qualité supérieure. Ce site moderne et responsive a été conçu en s'inspirant des meilleures pratiques de l'industrie, notamment du site Nedstar.

## 📁 Structure des Fichiers

```
optima-trade-website/
│
├── index.html          # Page principale HTML
├── styles.css          # Feuille de styles CSS
├── script.js           # Fichier JavaScript
├── logo.png            # Logo Optima Trade (à ajouter)
└── README.md           # Ce fichier
```

## 🎨 Caractéristiques

### Design & UX
- ✅ Design moderne et professionnel
- ✅ Palette de couleurs Optima Trade (Turquoise #64C2C2)
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Animations fluides et élégantes
- ✅ Navigation fixe avec effet de scroll
- ✅ Hero section impactante avec statistiques
- ✅ Sections complètes (À propos, Produits, Services, Certifications)
- ✅ Formulaire de demande de devis interactif

### Fonctionnalités
- Navigation smooth scroll
- Menu mobile responsive
- Animations au défilement (Intersection Observer)
- Validation de formulaire
- Effets de hover sur les cartes
- Bouton "Retour en haut"
- Effet parallaxe sur le hero
- Compteurs animés pour les statistiques

## 🚀 Installation

### 1. Préparation des fichiers

1. Créez un dossier pour votre site (ex: `optima-trade-website`)
2. Placez les fichiers suivants dans ce dossier:
   - `index.html`
   - `styles.css`
   - `script.js`

### 2. Ajout du logo

Vous devez ajouter votre logo Optima Trade:
- Nom du fichier: `logo.png`
- Format recommandé: PNG avec fond transparent
- Dimensions recommandées: 200px de largeur (hauteur proportionnelle)
- Placez le fichier `logo.png` dans le même dossier que les autres fichiers

**Alternative si vous n'avez pas le logo en PNG:**
Modifiez les lignes suivantes dans `index.html`:
```html
<!-- Ligne 27 et autres occurrences -->
<img src="logo.png" alt="Optima Trade Logo" class="logo-img">
```
Remplacez `logo.png` par le chemin vers votre fichier logo.

### 3. Test en local

Pour tester le site sur votre ordinateur:

**Option A - Ouvrir directement:**
- Double-cliquez sur `index.html`
- Le site s'ouvrira dans votre navigateur par défaut

**Option B - Serveur local (recommandé):**
Si vous avez Python installé:
```bash
# Python 3
python -m http.server 8000

# Puis ouvrez: http://localhost:8000
```

Si vous avez Node.js:
```bash
npx http-server
```

## 📤 Publication sur un Hébergeur

### Pour hébergeurs standards (comme OVH, Hostinger, etc.)

1. **Via FTP/SFTP:**
   - Connectez-vous à votre hébergeur avec un client FTP (FileZilla, WinSCP)
   - Uploadez TOUS les fichiers dans le dossier `public_html` ou `www`
   - Assurez-vous que `index.html` est à la racine

2. **Via le gestionnaire de fichiers de l'hébergeur:**
   - Connectez-vous au panneau de contrôle (cPanel, Plesk, etc.)
   - Accédez au gestionnaire de fichiers
   - Uploadez tous les fichiers dans le dossier public

### Pour services d'hébergement modernes

**Netlify (gratuit et facile):**
1. Créez un compte sur [netlify.com](https://www.netlify.com)
2. Glissez-déposez le dossier complet sur leur interface
3. Votre site sera en ligne en quelques secondes!

**Vercel (gratuit):**
1. Créez un compte sur [vercel.com](https://vercel.com)
2. Importez votre projet
3. Déployez en un clic

**GitHub Pages (gratuit):**
1. Créez un repository GitHub
2. Uploadez vos fichiers
3. Activez GitHub Pages dans les paramètres

## ⚙️ Personnalisation

### Modifier les couleurs

Dans `styles.css`, ligne 13-18:
```css
:root {
    --primary-color: #64C2C2;      /* Couleur principale */
    --primary-light: #89D4D4;       /* Couleur claire */
    --primary-dark: #2E7D7D;        /* Couleur foncée */
    --secondary-color: #1A4D4D;     /* Couleur secondaire */
    --accent-turquoise: #64C2C2;    /* Accent */
}
```

### Modifier les coordonnées

Dans `index.html`, cherchez les sections suivantes et modifiez:

**Téléphone** (ligne ~465):
```html
<div class="contact-value">+237 XXX XXX XXX</div>
```

**Email** (ligne ~472):
```html
<div class="contact-value">contact@optimatrade.com</div>
```

**Adresse** (ligne ~479):
```html
<div class="contact-value">Bamenda, Cameroun</div>
```

### Ajouter du contenu

- **Sections**: Chaque section est clairement identifiée dans le HTML
- **Images de produits**: Ajoutez des images dans les sections `.product-image`
- **Certifications**: Ajoutez vos logos de certifications

## 📱 Compatibilité

- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ✅ Responsive mobile/tablette

## 🔧 Dépendances

Le site utilise des CDN externes (aucune installation nécessaire):
- **Google Fonts** - Police Inter
- **Font Awesome 6.4.0** - Icônes

## 📊 Optimisation SEO

Le site inclut:
- Meta descriptions
- Balises sémantiques HTML5
- Structure de titres optimisée
- Alt text pour les images (à compléter)
- URLs propres et lisibles

## 🎯 Prochaines Étapes Recommandées

1. **Ajouter Google Analytics**
   - Créez un compte Google Analytics
   - Ajoutez le code de suivi dans `index.html` avant `</head>`

2. **Optimiser les images**
   - Compressez les images (TinyPNG, ImageOptim)
   - Utilisez le format WebP pour de meilleures performances

3. **Ajouter un système de gestion de formulaires**
   - Intégrez FormSpree, Netlify Forms, ou EmailJS
   - Ou créez un backend pour traiter les soumissions

4. **Certificat SSL**
   - La plupart des hébergeurs offrent Let's Encrypt gratuitement
   - Activez HTTPS pour la sécurité

5. **Backup régulier**
   - Sauvegardez régulièrement vos fichiers
   - Utilisez un système de versioning (Git)

## 📧 Support

Pour toute question sur le site:
- Vérifiez d'abord la console du navigateur (F12) pour les erreurs
- Assurez-vous que tous les fichiers sont bien uploadés
- Vérifiez les chemins des fichiers (surtout pour le logo)

## 📄 Licence

© 2025 Optima Trade. Tous droits réservés.

---

**Développé avec professionnalisme pour Optima Trade**
*Improve your business...*