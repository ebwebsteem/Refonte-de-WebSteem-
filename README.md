# WebSteem

Le nouveau site de l'agence WebSteem et son back-office.

- **Le site** : Next.js 16, à la racine du projet
- **Le back-office** : Strapi 5, dans `back-end/`
- **La base de données** : SQLite en local, MariaDB sur le serveur

## Où en est le projet

Au 31 décembre 2026.

**Fait**

- Toutes les pages du site, de 320 à 3840 px de large
- L'animation de l'accueil et les décors automatiques selon les fêtes
- Le référencement : titres, plan du site, `robots.txt`, données structurées, redirections de l'ancien site
- Les pages légales
- Le back-office : tous les types de contenu, l'administration en français, l'import des contenus actuels
- Le site branché sur Strapi : textes, images, référencement et redirections
- La page article du blog : catégories, sommaire qui suit la lecture, partage, auteur, articles du même thème
- Les profils LinkedIn sur la page Équipe

**À faire**

- [ ] Envoi du formulaire de contact
- [ ] Prise de rendez-vous : les créneaux affichés sont des exemples
- [ ] Espace client : contenu à définir
- [ ] Envoi des e-mails de Strapi (mot de passe oublié)
- [ ] Pilote `mysql2` pour MariaDB (PR #12)
- [ ] Préproduction, puis mise en ligne
- [ ] Remplacer les photos trop petites et compléter les mentions `[À FOURNIR]`, que le site n'affiche pas
- [ ] Faire confirmer par Emmanuel avant la mise en ligne : la messagerie qui reçoit les demandes et la durée de conservation des données

## Installer le projet

Il faut **Node.js 22**.

### Le site

```bash
npm install
npm run dev     # travailler, sur http://localhost:3000
npm run build   # construire
npm run start   # lancer le site construit
```

### Le back-office

```bash
cd back-end
npm ci
cp .env.example .env
```

Dans `.env`, remplacer chaque « tobemodified », y compris les deux de `APP_KEYS`, par une clé tirée au hasard, différente à chaque fois :

```bash
openssl rand -base64 32
```

Puis remplir la base et démarrer :

```bash
npm run import:contenus    # les textes et les images du site
npm run import:wordpress   # les articles du blog, une seule fois
npm run develop            # http://localhost:1337/admin
```

- Strapi doit être **arrêté** pendant les imports.
- `import:contenus` peut être relancé, et doit l'être après une mise à jour du code. Il n'écrase jamais une fiche existante. Il remplit une seule fois les champs ajoutés depuis (profil LinkedIn, présentation), et seulement s'ils sont vides. Une disposition de formulaire changée à la main est gardée.
- `import:wordpress` **remplace** les articles déjà importés. Ne pas le relancer après les avoir modifiés dans Strapi.
- Au premier démarrage, Strapi demande de créer un compte. Il reste sur l'ordinateur.
- Pour l'interface en français : son profil, puis « Interface language ».

### Relier les deux

1. Dans Strapi : Paramètres → Jetons d'API → Ajouter une entrée, de type **Lecture seule**.
2. À la racine du projet : `cp .env.example .env.local`, puis coller le jeton après `STRAPI_API_TOKEN=`.

`STRAPI_URL` est lue pendant le build : la changer oblige à reconstruire le site.

## Du back-office au site

| Pour… | Ouvrir, dans le gestionnaire de contenu |
|---|---|
| Écrire un article | « Blog : articles », puis « Créer une entrée » |
| Changer le titre ou l'introduction d'une page | « Pages : titres et introductions », ou la page elle-même dans les pages uniques |
| Changer les mentions légales, les CGV ou la FAQ | « Pages : pages légales », « Pages : questions fréquentes » |
| Ajouter une personne, son profil LinkedIn ou sa présentation | « Membres de l'équipe » |
| Rediriger une ancienne adresse | « Technique : redirections » |

- **Publier** suffit. Le changement est prêt en une minute environ, sans reconstruire. Le premier visiteur qui passe ensuite voit encore l'ancienne version, le suivant voit la nouvelle.
- **Dépublier ou supprimer** une fiche la retire partout : sa page, les listes, le plan du site et `sitemap.xml`.
- **Un champ vide** masque ce qu'il devait afficher.
- **Un texte à compléter plus tard** : écrire `[À FOURNIR]` à sa place, avec une précision si besoin, comme `[À FOURNIR : le nom du photographe]`. C'est un pense-bête : le visiteur et Google ne le voient jamais.
  - Le champ est traité comme un champ vide. Dans un texte de plusieurs lignes, seule la ligne qui porte la mention est masquée.
  - Un point de liste sans texte ne s'affiche pas, ni son titre. Une section dont tous les points sont masqués disparaît en entier.
  - Un projet, un service, une offre, un article ou une personne dont le nom est à fournir ne s'affiche pas.
  - Dès que la mention est remplacée par un vrai texte et la fiche publiée, il s'affiche.
- **Un passage à vérifier** : écrire `[À CONFIRMER]` ou `[À COMPLÉTER]` à côté, avec une précision si besoin. Seuls les crochets et leur contenu sont masqués, le texte autour reste. Une ligne qui ne contient que la mention disparaît, avec son titre s'il ne reste rien dessous.
- **Article du blog** : le sommaire se fait tout seul avec les titres du texte. Les articles voisins, récents et du même thème aussi. La présentation de l'auteur vient de sa fiche, dans « Membres de l'équipe ».
- **LinkedIn** : sur la page Équipe, la carte d'une personne mène à son profil. Seules les adresses `https://` de linkedin.com sont acceptées. Champ vide : ni logo, ni lien.
- **Titres et introductions** : une fiche par page existante. Strapi refuse une adresse inconnue ou déjà prise.
- **Redirections** : une page en ligne passe toujours avant une redirection.
- **Strapi éteint** : le site garde sa dernière bonne version. Un build fait à ce moment-là prend les contenus de `src/content/`.

Restent dans le code : les menus, l'espace client, la page 404, les décors de fêtes, les questions du formulaire, les créneaux de rendez-vous et les petits libellés répétés.

### Ajouter un contenu dans le code

1. Le type que renvoie Strapi va dans `src/types/strapi.ts`, celui du site dans `src/types/contenus.ts`.
2. La lecture va dans `src/lib/strapi/`, avec `lisFiches` ou `lisUnique` : ces fonctions gèrent le cache et les pannes.
3. Pour un nouveau dossier de page, compléter la liste de `src/proxy.ts`.
4. Pour une page dont les textes vont dans « Pages : titres et introductions », ajouter son adresse dans `back-end/src/pages.ts`.

## S'y retrouver

| Dossier | Contenu |
|---|---|
| `src/app/` | Les pages du site |
| `src/components/` | Les morceaux de page |
| `src/content/` | Les contenus de départ : ils remplissent Strapi, et le remplacent s'il est éteint pendant un build |
| `src/lib/strapi/` | La lecture de Strapi : tout le site passe par là |
| `src/lib/` | Les autres fonctions : référencement, plan du site, dates |
| `src/proxy.ts` | Les redirections des anciennes adresses |
| `public/` | Les images et les logos |
| `back-end/src/api/` | Les types de contenu de Strapi |
| `back-end/src/components/` | Les blocs réutilisés dans ces types |
| `back-end/scripts/` | Les imports, et les libellés français des formulaires |

## Travailler à plusieurs

- `develop` est protégée : on travaille sur une branche `feature/…`, puis on ouvre une pull request.
- Messages de commit en français : `feat(blog): …`, `fix(accueil): …`.
- **Ce dépôt est public.** Aucun mot de passe, jeton, fichier `.env`, export de base de données ou donnée de client.
- Les types de contenu se modifient en local, puis passent par Git. Ne jamais relier un Strapi local à la base du serveur : en développement, il modifie les tables tout seul.

## Ouvrir le site à Google : `SITE_INDEXABLE`

Par défaut, **aucune page n'est proposée aux moteurs de recherche** : chacune porte la consigne `noindex`, et `robots.txt` ferme le site aux robots des IA. La préproduction est donc protégée sans rien faire.

Pour ouvrir le vrai site, la variable `SITE_INDEXABLE` doit valoir exactement `oui` **au moment du build** :

```bash
SITE_INDEXABLE=oui npm run build
```

Elle peut aussi être écrite dans le fichier `.env.production.local` du serveur de production (jamais dans celui de la préproduction).

- La valeur est figée pendant le build. La changer ensuite ne fait rien : il faut reconstruire le site.
- Toute autre valeur (`Oui`, `true`, `1`…) laisse le site fermé.
- `/espace-client` et la page 404 restent en `noindex` dans tous les cas.

Pour vérifier, ouvrir `/robots.txt` : la ligne `Sitemap:` n'est présente que si le site est ouvert.

`noindex` éloigne les moteurs de recherche, pas les visiteurs : pour que personne ne voie la préproduction, il faut un mot de passe sur le serveur.

## Régler le référencement

Tout est dans Strapi. Chaque fiche a un bloc « Référencement » : titre, description, image de partage, adresse de référence, et une case pour la masquer. Un champ vide est calculé depuis le contenu de la page. L'image de partage par défaut et l'accès des robots des IA sont dans les Réglages du site.
