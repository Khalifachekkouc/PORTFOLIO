# 💼 Portfolio — Khalifa Chekkouch

Un portfolio personnel moderne, interactif et minimaliste conçu avec **Next.js**, **TypeScript** et **Tailwind CSS**, mettant en valeur mes projets Full-Stack, ma stack technique et mon parcours.

## 📸 Aperçu du Portfolio

| Section Hero & Présentation | Galerie des Projets | Détails & Aperçu d'un Projet |
| :---: | :---: | :---: |
| ![Hero](./screenshots/hero.png) | ![Projets](./screenshots/projects.png) | ![Détail](./screenshots/detail.png) |

## ✨ Fonctionnalités Principales

* **🎨 Design Épuré & Micro-interactions :** Interface soignée avec un curseur personnalisé (`InkCursor`), des animations fluides et une mise en page responsive.
* **🗂️ Vitrine de Projets Interactive (`Projects` & `ProjectDetail`) :** Présentation détaillée de chaque réalisation avec aperçus visuels en haute qualité (`Lightbox`), stack utilisée et liens associés.
* **🎫 Système de Ticket / Contact (`Ticket`) :** Composant interactif permettant aux recruteurs ou clients de prendre contact facilement.
* **📄 Consultation & Téléchargement du CV :** Accès direct au CV au format PDF (`Khalifa_Chekkouch_CV.pdf`).
* **🐳 Prêt pour la Conteneurisation :** Inclus un `Dockerfile` optimisé pour un déploiement rapide et reproductible.

## 🛠️ Stack Technique

* **Framework :** Next.js (App Router) & React
* **Langage :** TypeScript
* **Styling :** Tailwind CSS
* **Conteneurisation :** Docker

## 🚀 Installation et Démarrage en Local

1. **Installer les dépendances :**
   ```bash
   npm install
   ```

2. **Lancer le serveur de développement :**
   ```bash
   npm run dev
   ```

3. **Ouvrir dans le navigateur :**
   Accédez à `http://localhost:3000`.

## 📂 Structure du Projet

```text
PORTFOLIO-main/
├── app/
│   ├── globals.css           # Styles globaux et configuration Tailwind
│   ├── icon.svg              # Favicon de l'application
│   ├── layout.tsx            # Structure globale et métadonnées
│   └── page.tsx              # Page d'accueil principale
├── components/
│   ├── About.tsx             # Section À propos
│   ├── Hero.tsx              # Section d'accueil principale
│   ├── InkCursor.tsx         # Curseur interactif personnalisé
│   ├── Lightbox.tsx          # Visionneuse d'images en plein écran
│   ├── ProjectDetail.tsx     # Vue détaillée d'un projet
│   ├── Projects.tsx          # Liste et filtrage des projets
│   ├── Stack.tsx             # Technologies et compétences techniques
│   └── Ticket.tsx            # Composant de contact / prise de rendez-vous
├── data/
│   └── profile.ts            # Données du profil, expériences et projets
├── public/
│   ├── Khalifa_Chekkouch_CV.pdf
│   └── screens/              # Captures d'écran des projets présentés
├── screenshots/              # Captures d'écran du portfolio pour le README
├── Dockerfile                # Configuration Docker
└── package.json
```
