# Déploiement (gratuit) — Cloudflare Pages ou Netlify

1. `git init && git add . && git commit -m "portfolio"` puis poussez sur GitHub
   (`node_modules`, `dist` et `.env` sont déjà dans .gitignore).
2. Cloudflare Pages ou Netlify → "Import from Git" → choisir le dépôt.
3. Build command : `npm run build`   |   Output directory : `dist`   |   Node 20+
4. Après déploiement, vérifier :
   - /projects, et un rechargement sur /education ou /skills
   - console du navigateur : aucun message "Refused to ..." (CSP dans public/_headers)
   - les images Unsplash/Pexels et le logo EMSI se chargent
5. Si la CSP bloque quelque chose, passer temporairement l'en-tête en
   `Content-Security-Policy-Report-Only` dans public/_headers, corriger, puis remettre.

Avant de publier : voir les points "à vérifier" (Traffic Vision, codes de certificats,
logo EMSI, image OG).
