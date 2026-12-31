import type { NextConfig } from "next";

// Même valeur par défaut que dans src/lib/strapi/client.ts
const strapi = new URL(process.env.STRAPI_URL ?? "http://localhost:1337");

/** Strapi tourne sur la même machine ou le même réseau que le site. */
const strapiLocal = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/.test(strapi.hostname);

/** Envoyés avec chaque page. */
const enTetes = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Un autre site n'apprend que l'adresse websteem.com. YouTube refuse la vidéo s'il ne la reçoit pas.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Aucun site ne peut afficher celui-ci dans un cadre
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  // Build autonome pour le déploiement Passenger (repris de develop)
  output: "standalone",
  // process.cwd() plutôt que __dirname : __dirname n'existe pas quand Next
  // compile ce fichier en module ES (cas du compilateur WebAssembly de secours).
  outputFileTracingRoot: process.cwd(),

  // Lue ici, au moment du build : la même réponse vaut pour toutes les pages,
  // y compris celles que Next reconstruit plus tard. Voir README.md.
  env: { SITE_INDEXABLE: process.env.SITE_INDEXABLE ?? "" },

  headers: async () => [{ source: "/:chemin*", headers: enTetes }],
  poweredByHeader: false,

  // Une vidéo déposée dans Strapi : le navigateur la lit à travers le site
  rewrites: async () => [{ source: "/uploads/:chemin*", destination: new URL("/uploads/:chemin*", strapi).href }],

  // Nécessaire pour 'use cache' / cacheLife / cacheTag (appels Strapi)
  cacheComponents: true,
  partialPrefetching: true,
  // Fraîcheur des contenus de Strapi. Deux caches se suivent, la réponse de Strapi
  // puis la page : 30 secondes chacun, donc une minute en tout. Sans « expire »,
  // une page périmée reste en ligne tant que Strapi ne répond pas.
  cacheLife: { strapi: { stale: 30, revalidate: 30 } },
  // En développement, Next signale toute page dont le contenu se garde moins de
  // 5 minutes : elle n'est pas préchargée en entier. C'est voulu ici, pour que
  // les contenus restent frais. Sans effet sur le site construit.
  experimental: { instantInsights: { validationLevel: "manual-warning" } },

  images: {
    // Sobriété : AVIF (le plus léger) puis WebP selon ce que le navigateur
    // accepte. Next convertit les photos à la volée et garde le résultat en cache.
    formats: ["image/avif", "image/webp"],
    // Qualité unique pour toutes les <Image> : assez haute pour les captures de
    // sites et les visages, dont les fichiers d'origine sont déjà légers.
    qualities: [80],
    // <Image> de Next.js refuse les images externes non déclarées ici :
    // on autorise uniquement le dossier des médias uploadés dans Strapi.
    remotePatterns: [
      {
        protocol: strapi.protocol === "https:" ? "https" : "http",
        hostname: strapi.hostname,
        port: strapi.port,
        pathname: "/uploads/**",
      },
    ],
    // Next bloque les images d'une adresse locale (protection SSRF). On ne les
    // autorise que si Strapi est lui-même à une adresse locale.
    dangerouslyAllowLocalIP: strapiLocal,
  },
};

export default nextConfig;
