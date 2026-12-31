/**
 * Nom d'un élément du cadre (en-tête, pied de page) pour le passage animé.
 * Il change avec la page : l'ancien s'efface et le nouveau apparaît, chacun à
 * sa place. Avec un nom fixe, il glisserait de l'une à l'autre.
 */
export function transitionCadre(element: "tete" | "pied", chemin: string): React.CSSProperties {
  return { viewTransitionName: `${element}${chemin.replace(/[^\w-]/g, "-")}`, viewTransitionClass: "page" };
}
