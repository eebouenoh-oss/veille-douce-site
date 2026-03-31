# Veille Douce - Website

Site vitrine professionnel pour Veille Douce, services à domicile pour aînés.

## Fonctionnalités

✅ Responsive (mobile + desktop)
✅ Bilingue (FR/EN) avec sélecteur de langue
✅ Formulaire WhatsApp intégré
✅ Animation au scroll
✅ Design moderne et accessible

## Déploiement sur GitHub Pages (gratuit)

### Étape 1 : Créer un dépôt GitHub
1. Va sur https://github.com/new
2. Crée un nouveau repo nommé `veille-douce-site`
3. Clone les fichiers du dossier `site_web_veille_douce` vers ton repo

### Étape 2 : Activer GitHub Pages
1. Va dans Settings > Pages
2. Sélectionne "Source" = "GitHub Actions"
3. Le site sera automatiquement publié à : `https://tonusername.github.io/veille-douce-site`

### Étape 3 : Mettre à jour le numéro WhatsApp
Ouvre `script.js` et remplace `14185554321` par ton vrai numéro WhatsApp (format international sans + ni espace).

## Structure des fichiers

```
site_web_veille_douce/
├── index.html         # Page principale
├── styles.css         # Styles CSS
├── script.js          # Logique JS (langue + WhatsApp)
└── .github/workflows/deploy.yml  # Configuration GitHub Actions
```

## Utilisation locale

Double-clique sur `index.html` pour tester.

## À venir / Améliorations possibles

- Intégration d'une vraie base de données de contacts
- Page galerie/portfolio
- Blog avec actualités
- Intégration Google Maps
