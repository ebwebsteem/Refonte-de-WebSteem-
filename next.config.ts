import type { NextConfig } from "next";
import { redirections } from "./src/content/redirections";

// Même valeur par défaut que dans src/lib/strapi/client.ts
const strapiUrl = process.env.STRAPI_URL ?? "http://localhost:1337";

const nextConfig: NextConfig = {
  // Build autonome pour le déploiement Passenger (repris de develop)
  output: "standalone",
  // process.cwd() plutôt que __dirname : __dirname n'existe pas quand Next
  // compile ce fichier en module ES (cas du compilateur WebAssembly de secours).
  outputFileTracingRoot: process.cwd(),

  // Lue ici, au moment du build : la même réponse vaut pour toutes les pages,
  // y compris celles que Next reconstruit plus tard. Voir README.md.
  env: { SITE_INDEXABLE: process.env.SITE_INDEXABLE ?? "" },

  // Adresses de l'ancien site
  redirects: async () =>
    Object.entries(redirections).map(([source, destination]) => ({ source, destination, permanent: true })),

  // Nécessaire pour 'use cache' / cacheLife / cacheTag (appels Strapi)
  cacheComponents: true,
  partialPrefetching: true,
  // Fraîcheur des contenus de Strapi. Deux caches se suivent, la réponse de Strapi
  // puis la page : 30 secondes chacun, donc une minute en tout. Sans « expire »,
  // une page périmée reste en ligne tant que Strapi ne répond pas.
  cacheLife: { strapi: { stale: 30, revalidate: 30 } },

  images: {
    // Sobriété : AVIF (le plus léger) puis WebP selon ce que le navigateur
    // accepte. Next convertit les photos à la volée et garde le résultat en cache.
    formats: ["image/avif", "image/webp"],
    // Qualité unique pour toutes les <Image> : assez haute pour les captures de
    // sites et les visages, dont les fichiers d'origine sont déjà légers.
    qualities: [80],
    // <Image> de Next.js refuse les images externes non déclarées ici :
    // on autorise uniquement le dossier des médias uploadés dans Strapi.
    remotePatterns: [new URL(`${strapiUrl}/uploads/**`)],
    // En local, Strapi tourne sur localhost. Depuis Next 16, l'optimisation
    // d'images venant d'une IP locale est bloquée par défaut (protection SSRF).
    // On ne l'autorise qu'en développement.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
