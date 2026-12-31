/** Petits calculs partagés par les animations. */

/** Garde une valeur entre deux bornes. */
export const serre = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Passe de a à b quand t va de 0 à 1. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Départ et arrivée en douceur, pour t entre 0 et 1. */
export const doux = (t: number) => t * t * (3 - 2 * t);

/** Angle à viser pour aller de u à v par le plus court chemin (en degrés). */
export const angle = (u: number, v: number) => u + (((v - u + 540) % 360) - 180);
