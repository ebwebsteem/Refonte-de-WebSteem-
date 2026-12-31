import type { MetadataRoute } from "next";
import { adresseComplete, siteIndexable } from "@/lib/seo";
import { lisReglages } from "@/lib/strapi/reglages";

/*
 * Noms relevés le 30 décembre 2026 dans les documentations officielles :
 *   OpenAI      https://developers.openai.com/api/docs/bots
 *   Anthropic   https://support.claude.com/en/articles/8896518
 *   Perplexity  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
 *   Google      https://developers.google.com/crawling/docs/google-extended
 */

/**
 * Lisent le site pour répondre à une question et le citer. ChatGPT-User et
 * Perplexity-User agissent à la demande d'une personne : OpenAI et Perplexity
 * préviennent qu'ils peuvent passer outre ce fichier.
 */
const recherche = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

/**
 * Lisent le site pour entraîner des modèles. Perplexity déclare n'avoir aucun
 * robot de ce type. Fermer Google-Extended retire aussi le site des réponses de
 * Gemini, mais ne change rien à la recherche Google.
 *
 * Les réponses par IA de la recherche Google (« Aperçus IA ») ne se règlent pas
 * ici : elles suivent Googlebot, et leur réglage est dans la Search Console.
 */
const entrainement = ["GPTBot", "ClaudeBot", "Google-Extended"];

/** /robots.txt */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { accesIa } = await lisReglages();
  const acces = (ouvert: boolean) => (ouvert && siteIndexable ? { allow: "/" } : { disallow: "/" });
  return {
    rules: [
      // Toujours ouvert : un moteur doit pouvoir lire une page pour y voir son « noindex »
      { userAgent: "*", allow: "/" },
      { userAgent: recherche, ...acces(accesIa.recherche) },
      { userAgent: entrainement, ...acces(accesIa.entrainement) },
    ],
    sitemap: siteIndexable ? adresseComplete("/sitemap.xml") : undefined,
  };
}
