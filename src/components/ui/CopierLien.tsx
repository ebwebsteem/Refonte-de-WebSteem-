"use client";

import { useState } from "react";

type Props = {
  /** Texte du bouton, puis ce qui le remplace un instant après le clic */
  textes: { copier: string; copie: string; echec: string };
};

/** Bouton qui copie l'adresse de la page. */
export function CopierLien({ textes }: Props) {
  const [texte, setTexte] = useState(textes.copier);

  async function copie() {
    // Sans connexion sécurisée, le navigateur refuse l'accès au presse-papiers
    const reussi = await navigator.clipboard?.writeText(location.origin + location.pathname).then(
      () => true,
      () => false,
    );
    setTexte(reussi ? textes.copie : textes.echec);
    setTimeout(() => setTexte(textes.copier), 4000);
  }

  return (
    <button type="button" onClick={copie}>
      <span aria-live="polite">{texte}</span>
    </button>
  );
}
