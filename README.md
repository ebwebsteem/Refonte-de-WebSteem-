# WebSteem

Le site de l'agence, en Next.js. Il faut Node.js 22.

```bash
npm install
npm run dev     # travailler, sur http://localhost:3000
npm run build   # construire
npm run start   # lancer le site construit
```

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

Tout est dans `src/content/seo.ts` : titre, description, image de partage et adresse de référence de chaque page, pages à masquer, et accès des robots des IA. Un champ vide est calculé depuis le contenu de la page.

Pour lire ces réglages dans Strapi plus tard, une seule fonction est à changer : `reglagesDe`, dans `src/lib/seo.ts`. Le code à y mettre est écrit au-dessus d'elle.
