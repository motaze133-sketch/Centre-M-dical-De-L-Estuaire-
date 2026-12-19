# Centre Médical de l'Estuaire

## Présentation

**Centre Médical de l'Estuaire** (*Centre Hospitalier de l'Estuaire*) — Site web institutionnel de l'établissement médical spécialisé en hépato-gastro-entérologie et endoscopie digestive, situé au 689 Rue Joffre, Akwa, Douala, Cameroun.

## Description

Site vitrine médical bilingue **Français / Anglais** avec gestion native du **mode clair et du mode sombre**, prise de rendez-vous orientée vers WhatsApp, présentation des spécialités, pathologies et examens pratiqués, ainsi que la présentation du fondateur et directeur, le Dr Hubert Leundji.

## Technologies

- **Next.js** (App Router, génération statique SSG)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React**
- **Framer Motion**
- **ESLint & Prettier**

## Installation

```bash
git clone https://github.com/motaze133-sketch/Centre-M-dical-De-L-Estuaire-.git

cd Centre-M-dical-De-L-Estuaire-

npm install
```

## Démarrage

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Production

```bash
npm run build
npm run start
```

## Variables d'environnement

Le site fonctionne sans variable obligatoire en local. Pour le déploiement en production (SEO, URLs canoniques, `hreflang` et `sitemap.xml`), vous pouvez configurer :

- `NEXT_PUBLIC_SITE_URL` : URL publique du site en production (par défaut `https://www.centremedicaldelestuaire.com`).
