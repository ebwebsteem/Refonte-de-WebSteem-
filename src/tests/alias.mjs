/**
 * Lit les imports du site comme le fait Next : « @/ » désigne le dossier src/, et
 * l'extension .ts ne s'écrit pas. Chargé par « npm test ».
 */
import { registerHooks } from "node:module";

const src = new URL("../", import.meta.url).href;

registerHooks({
  resolve(nom, contexte, suivant) {
    const adresse = nom.startsWith("@/") ? new URL(nom.slice(2), src) : new URL(nom, contexte.parentURL ?? src);
    if (!adresse.href.startsWith(src)) return suivant(nom, contexte);
    const fichier = /\.m?[jt]s$/.test(adresse.pathname) ? adresse.href : `${adresse.href}.ts`;
    return { ...suivant(fichier, contexte), ...(fichier.endsWith(".ts") && { format: "module-typescript" }) };
  },
});
