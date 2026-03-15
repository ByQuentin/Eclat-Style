# 🎨 ÉCLAT & STYLE - GUIDE DE CRÉATION WORDPRESS

## 📋 Vue d'ensemble

Ce dossier contient la **maquette HTML complète** du site "Éclat & Style" - salon de coiffure à Cusset.
Vous allez recréer ce design dans **WordPress avec Elementor**.

---

## 🎨 PALETTE COULEURS

**Copiez ces codes couleurs dans Elementor :**

```
Rose poudré principal: #E8B4BC
Rose clair: #F5E6E8
Rose très doux: #FFF5F7
Doré: #D4AF37
Doré clair: #F0E68C
Doré pale: #FFF9E6
Noir doux: #2C2C2C
Gris: #6B6B6B
Gris clair: #E5E5E5
Blanc cassé: #FAF9F6
```

---

## 📝 TYPOGRAPHIE

**Polices Google Fonts à installer :**

1. **Playfair Display** (titres, logo)
   - Poids : 400, 600, 700
   - Style : normal + italic

2. **Montserrat** (texte courant)
   - Poids : 300, 400, 500, 600

**Installation dans WordPress :**
- Allez dans Elementor > Paramètres du site > Typographie
- Ajoutez les 2 polices Google Fonts

---

## 🏗️ STRUCTURE DU SITE

### Pages à créer :

1. **Accueil** (index.html)
2. **Prestations & Tarifs** (prestations.html)
3. **Galerie** (galerie.html)
4. **Contact** (contact.html)

### Menu de navigation :

```
Accueil | Prestations | Galerie | Réserver (bouton CTA) | Contact
```

---

## 📄 PAGE 1 : ACCUEIL (index.html)

### Section 1 : HERO

**Type Elementor :** Section pleine largeur

**Contenu :**
- Titre H1 : "Révélez votre style, exprimez votre personnalité"
- Tag au-dessus : "Nouveau salon à Cusset"
- Sous-titre : "Coiffure femme · Couleur · Soins capillaires"
- 2 boutons : "Prendre rendez-vous" (lien Planity) + "Nos prestations"

**Design :**
- Background : Dégradé rose/doré (#FFF5F7 → #FFF9E6)
- Ajouter des cercles en overlay (optionnel)
- Padding : 150px top / 100px bottom

---

### Section 2 : BIENVENUE

**Type Elementor :** 2 colonnes (1:1)

**Colonne gauche :**
- Image du salon (utiliser une photo Unsplash de salon de coiffure)
- Badge "3 mois à Cusset" en position absolute (coin bas droit)

**Colonne droite :**
- Tag : "Bienvenue"
- H2 : "Un salon où vous vous sentez bien"
- Texte de présentation (voir index.html)
- 2 features avec icônes (✨ Écoute personnalisée, 🌿 Produits de qualité)

**Design :**
- Background : blanc
- Padding section : 100px

---

### Section 3 : PRESTATIONS (aperçu)

**Type Elementor :** Grille 4 colonnes

**Contenu :** 4 cartes services
1. Coupes femme - À partir de 35€
2. Couleur & mèches - À partir de 55€
3. Soins capillaires - À partir de 25€
4. Coiffures événements - Sur devis

**Design :**
- Background section : #FFF5F7 (rose très doux)
- Cartes : fond blanc, shadow légère
- Bordure top colorée au survol (#E8B4BC)
- Padding section : 100px

---

### Section 4 : GALERIE (aperçu)

**Type Elementor :** Grille 3 colonnes x 2 lignes

**Contenu :** 6 images de réalisations

**Design :**
- Images carrées (ratio 1:1)
- Overlay noir au survol avec texte blanc
- Gap : 24px entre les images

---

### Section 5 : CTA RÉSERVATION

**Type Elementor :** Section pleine largeur

**Contenu :**
- H2 : "Prête pour un nouveau look ?"
- Texte : "Réservez votre rendez-vous en ligne..."
- Bouton : "Réserver maintenant"

**Design :**
- Background : Dégradé rose → doré (#E8B4BC → #F0E68C)
- Texte blanc
- Padding : 80px

---

### Section 6 : INFOS PRATIQUES

**Type Elementor :** 3 colonnes

**Contenu :**
- Adresse | Horaires | Contact

**Design :**
- Background : #FFF5F7
- Cartes centrées avec icônes

---

## 📄 PAGE 2 : PRESTATIONS (prestations.html)

### En-tête de page

**Contenu :**
- Tag : "Nos services"
- H1 : "Prestations & Tarifs"
- Sous-titre

**Design :**
- Background dégradé rose/doré
- Padding : 140px top / 80px bottom

---

### Liste des prestations

**Structure :** 4 catégories

1. ✂️ Coupes femme (4 prestations)
2. 🎨 Couleur & Mèches (5 prestations)
3. 💆‍♀️ Soins Capillaires (3 prestations)
4. 💇‍♀️ Coiffures Événements (5 prestations)

**Type Elementor :**
- Chaque catégorie = Section
- Chaque prestation = Ligne avec 2 colonnes (info | prix)

**Voir prestations.html pour le détail complet**

---

## 📄 PAGE 3 : GALERIE (galerie.html)

**Type Elementor :** Grille 3 colonnes

**Contenu :** 12 images de réalisations

**Plugin recommandé :**
- "Essential Addons for Elementor" (gallery widget)
- Ou utiliser le widget natif "Gallery"

**Design :**
- Images carrées (1:1)
- Lightbox au clic
- Overlay avec titre au survol

---

## 📄 PAGE 4 : CONTACT (contact.html)

### Section formulaire

**Type Elementor :** 2 colonnes (40% / 60%)

**Colonne gauche :**
- Infos pratiques (adresse, horaires, tel, email)
- Encart "Réservation Planity"

**Colonne droite :**
- Formulaire Contact Form 7

**Champs du formulaire :**
- Nom + Prénom
- Email
- Téléphone
- Sujet (select)
- Message
- Bouton "Envoyer"

---

### Section carte Google Maps

**Type Elementor :** Widget Google Maps

**Adresse :**
```
12 rue de la République, 03300 Cusset
```

**Hauteur :** 450px

---

## 🔌 PLUGINS WORDPRESS NÉCESSAIRES

### Essentiels :
1. **Elementor** (page builder)
2. **Contact Form 7** (formulaires)
3. **WP Mail SMTP** (envoi emails)

### Recommandés :
4. **Yoast SEO** (référencement)
5. **Autoptimize** (optimisation vitesse)
6. **Smush** (compression images)

---

## 🎯 INTÉGRATION PLANITY

**Widget Planity à installer :**

1. Créez un compte sur Planity.com pour le salon
2. Récupérez le code widget dans les paramètres Planity
3. Dans Elementor, utilisez un widget "HTML" pour coller le code Planity

**Alternative simple :**
- Créez un bouton "Réserver" qui pointe vers l'URL Planity du salon

---

## 📱 RESPONSIVE DESIGN

**Points de rupture Elementor :**

**Mobile (< 768px) :**
- Grilles : passer de 3-4 colonnes à 1 colonne
- Hero : réduire padding
- Navigation : menu burger
- Textes : réduire tailles h1, h2

**Tablette (768px - 1024px) :**
- Grilles : passer à 2 colonnes
- Conserver la structure générale

---

## 🎨 CONSEILS ELEMENTOR

### Header/Footer

**Option 1 : Elementor Pro**
- Créer Header/Footer avec Elementor Theme Builder
- Avantage : contrôle total du design

**Option 2 : Thème WordPress**
- Utiliser un thème léger (Astra, GeneratePress)
- Personnaliser le header via le Customizer

---

### Animations

**Ajouter dans Elementor :**
- Animations d'entrée : "Fade In Up"
- Délai : 0.2s, 0.4s, 0.6s pour effet cascade
- Trigger : "On scroll into view"

---

### Optimisation

1. **Images :**
   - Format WebP recommandé
   - Taille max : 1920px largeur
   - Compression : 80-85%

2. **Polices :**
   - Limiter à 2 familles
   - Charger uniquement les poids utilisés

3. **Couleurs :**
   - Créer un jeu de couleurs global dans Elementor
   - Utiliser les variables de couleur partout

---

## 📝 CONTENUS TEXTUELS

Tous les textes sont dans les fichiers HTML :
- `index.html` → page accueil
- `prestations.html` → prestations complètes
- `galerie.html` → descriptions images
- `contact.html` → infos contact

**Copier-coller directement dans Elementor**

---

## 🖼️ IMAGES

**Sources recommandées (gratuites) :**
- Unsplash.com (mots-clés : "hair salon", "hairdresser", "hair color")
- Pexels.com
- Pixabay.com

**Tailles recommandées :**
- Hero : 1920x1080px
- Cartes services : 600x600px
- Galerie : 800x800px
- À propos : 800x1000px

---

## ✅ CHECKLIST AVANT LIVRAISON

- [ ] Header fixe avec effet scroll
- [ ] Menu responsive (burger mobile)
- [ ] Toutes les pages créées
- [ ] Formulaire de contact fonctionnel
- [ ] Lien Planity intégré
- [ ] Google Maps configuré
- [ ] Images optimisées
- [ ] Responsive testé (mobile, tablette, desktop)
- [ ] Footer avec mentions légales
- [ ] SEO : titres, descriptions, balises alt
- [ ] Test vitesse (PageSpeed Insights)

---

## 🚀 ORDRE DE CRÉATION RECOMMANDÉ

1. **Jour 1 : Setup**
   - Installer WordPress + Elementor
   - Installer les plugins
   - Créer les 4 pages vides
   - Configurer les polices et couleurs globales

2. **Jour 2-3 : Page Accueil**
   - Hero
   - Bienvenue
   - Prestations aperçu
   - Galerie mini
   - CTA + Infos

3. **Jour 4 : Pages secondaires**
   - Prestations complète
   - Galerie complète
   - Contact + formulaire

4. **Jour 5 : Finitions**
   - Header/Footer
   - Responsive
   - Optimisations
   - Tests

---

## 💡 ASTUCES ÉLÉMENTOR

**Dupliquer des sections :**
- Clic droit sur la section → Copier
- Créer nouvelle page → Coller
- Gain de temps énorme !

**Bibliothèque de templates :**
- Enregistrer chaque section réussie
- Réutiliser sur d'autres sites salons

**Raccourcis clavier :**
- Ctrl+S : Sauvegarder
- Ctrl+Shift+L : Historique
- Ctrl+D : Dupliquer

---

## 📞 SUPPORT

Des questions pendant la création ?

**Ressources :**
- Documentation Elementor : elementor.com/help
- YouTube : "Elementor tutorials"
- Forums : wordpress.org/support

**Contact ByQuentin :**
- contact@byquentin.fr
- Assistance comprise dans le forfait maintenance

---

**Bon courage ! Le résultat final sera magnifique ! 🎨✨**
