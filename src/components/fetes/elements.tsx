/** Morceaux communs à toutes les fêtes : les couches et la façon de poser un dessin. */
import styles from "./fetes.module.css";

/** Variables CSS d'un élément : variables({ i: 2 }) donne « --i: 2 ». */
export const variables = (valeurs: Record<string, string | number>) =>
  Object.fromEntries(Object.entries(valeurs).map(([nom, v]) => [`--${nom}`, v])) as React.CSSProperties;

type PropsElement = { className?: string; style?: React.CSSProperties; children?: React.ReactNode };

/** Élément de décor, ignoré par les lecteurs d'écran. */
export function Element({ className = "", ...props }: PropsElement) {
  return <div className={`${styles.decor} ${className}`.trim()} aria-hidden="true" {...props} />;
}

/** Objet planté derrière la crête orange de l'ouverture. */
export function Objet({
  x,
  haut,
  enfonce = 10,
  className = "",
  children,
}: {
  /** Place sur la largeur, de 0 à 1 */
  x: number;
  haut: number;
  /** Partie cachée derrière la crête, en pixels */
  enfonce?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Element className={`${styles.objet} ${className}`} style={variables({ f: x, h: haut, e: `${enfonce / 16}rem` })}>
      {children}
    </Element>
  );
}

/** Dessin posé sur le bord du bas, à droite. */
export function Pose({ haut, className = "", style, children }: PropsElement & { haut: string }) {
  return (
    <Element className={`${styles.pose} ${className}`} style={{ ...variables({ h: haut }), ...style }}>
      {children}
    </Element>
  );
}
