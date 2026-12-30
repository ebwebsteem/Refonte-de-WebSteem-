import { ViewTransition } from "react";

/**
 * Enveloppe de chaque page : au changement de page, l'ancienne s'efface et la
 * nouvelle apparaît (animations « .page » dans globals.css). À poser dans
 * chaque page.tsx : un layout ne change pas quand on navigue, il ne peut pas
 * déclencher ce passage.
 */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
