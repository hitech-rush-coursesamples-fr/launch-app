# Release Day — application de départ du module 6

Application Node.js du cours Docker 2026 : une page avec un message d'accueil et un compteur de visites.

- **Port :** 3000.
- **Routes :** `/` — le message d'accueil et le nombre de visites ; `/crash` — termine le processus avec le code 1 (pour les expériences avec la politique de redémarrage).
- **Données :** le compteur est stocké dans `/data/counter.txt` — monte un volume nommé sur `/data`, sinon le compteur disparaîtra avec le conteneur.
- **Build de l'image :** `.github/workflows/build.yml` — se lance sur un tag git `v*` et construit l'image pour `linux/amd64` et `linux/arm64`. Avant ton premier tag git, inscris ton espace de noms Docker Hub dans l'entrée `images` et crée les secrets `DOCKERHUB_USERNAME` et `DOCKERHUB_TOKEN` dans les paramètres de ton dépôt.

Lancement sans Docker Hub :

```bash
docker build -t app:dev .
docker run -d -p 8080:3000 -v data:/data --name app app:dev
```
