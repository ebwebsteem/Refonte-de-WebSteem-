/** Tracé de la flèche du logo, dans un carré de 185. */
export const TRACE_FLECHE = "M185 0 0 90l84 12 3 83z";

/** La flèche du logo, en décor à côté d'un texte. */
export function Fleche() {
  return (
    <svg viewBox="0 0 185 185" aria-hidden="true">
      <path fill="var(--fleche)" d={TRACE_FLECHE} />
    </svg>
  );
}
