import { ViewTransition } from "react";
import type { Donnee } from "@/lib/donnees-structurees";

type Props = {
  /** Le contenu de la page pour les moteurs de recherche (voir src/lib/donnees-structurees.ts) */
  donnees?: Donnee[];
  children: React.ReactNode;
};

/**
 * Enveloppe de chaque page : au changement de page, l'ancienne s'efface et la
 * nouvelle apparaît (animations « .page » dans globals.css). À poser dans
 * chaque page.tsx : un layout ne change pas quand on navigue, il ne peut pas
 * déclencher ce passage.
 */
export function Page({ donnees, children }: Props) {
  const graphe = donnees && JSON.stringify({ "@context": "https://schema.org", "@graph": donnees });
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>
        {children}
        {graphe && (
          <script
            type="application/ld+json"
            // « < » est remplacé pour qu'aucun texte ne puisse fermer la balise
            dangerouslySetInnerHTML={{ __html: graphe.replace(/</g, "\\u003c") }}
          />
        )}
      </div>
    </ViewTransition>
  );
}
