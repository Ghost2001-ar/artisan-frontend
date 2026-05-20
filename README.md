# Frontend Jokko Services

## Configuration locale

1. Dans le dossier `backend`, démarre ton backend local :
   - `npm install` (si besoin)
   - `npm start`
   - Le backend doit écouter sur `http://localhost:5000`

2. Dans le dossier `frontend`, démarre le frontend :
   - `npm install` (si besoin)
   - `npm start`

3. Le frontend utilise la variable d'environnement :
   - `REACT_APP_API_URL=http://localhost:5000/api`

4. Si tu veux modifier la configuration locale, utilise le fichier `.env` situé dans `frontend/`.

---

## Déploiement sur Vercel avec backend Render

Pour déployer le frontend sur Vercel en utilisant le backend déjà déployé sur Render :

1. Ouvre ton projet frontend sur Vercel.
2. Dans `Settings > Environment Variables`, ajoute :
   - `REACT_APP_API_URL` = `https://artisan-backend-1-pqmz.onrender.com/api`
3. Déploie le frontend.

> Le frontend Vercel enverra les requêtes API vers le backend Render.

---

## Astuce

- Si tu veux tester le frontend en local avec le backend Render, remplace simplement `REACT_APP_API_URL` par `https://artisan-backend-1-pqmz.onrender.com/api` dans `frontend/.env`.
- Ne mets jamais ton token ou secrets backend dans le frontend.
