"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./fetes.module.css";

/** Bourrelet de neige de y0 à y1, avec des bosses irrégulières mais toujours les mêmes. */
function bosses(L: number, y0: number, y1: number, epaisseur: number, pas: number, graine: number): string {
  let g = graine;
  const suivant = () => (g = (g * 16807) % 2147483647) / 2147483647;
  const nombre = Math.max(4, Math.round(L / pas));
  const points = Array.from({ length: nombre + 1 }, (_, i) => [(L * i) / nombre, y0 + ((y1 - y0) * i) / nombre]);

  let trace = `M0 ${y0 + 6}L0 ${y0 - epaisseur * 0.7}`;
  for (let i = 1; i <= nombre; i++) {
    const [a, b] = points[i - 1];
    const [c, d] = points[i];
    const bosse = epaisseur * (0.75 + suivant() * 0.9);
    trace += `Q${(a + c) / 2} ${(b + d) / 2 - bosse - epaisseur * 0.5} ${c} ${d - epaisseur * (0.45 + suivant() * 0.4)}`;
  }
  trace += `L${L} ${y1 + 5}`;
  for (let i = nombre; i > 0; i--) {
    const [a, b] = points[i - 1];
    const [c, d] = points[i];
    trace += `Q${(a + c) / 2} ${(b + d) / 2 + 4 + suivant() * epaisseur * 1.1} ${a} ${b + 4}`;
  }
  return `${trace}z`;
}

/** Neige posée sur la crête de l'ouverture ou en haut du pied de page. Elle suit la largeur de l'écran. */
export function NeigePosee({ sur }: { sur: "crete" | "pied" }) {
  const racine = useRef<HTMLDivElement>(null);
  const [{ L, H }, setTaille] = useState({ L: 0, H: 0 });

  useEffect(() => {
    const support = racine.current!.parentElement!;
    const observateur = new ResizeObserver(() => setTaille({ L: support.clientWidth, H: support.clientHeight }));
    observateur.observe(support);
    return () => observateur.disconnect();
  }, []);

  const petit = L < 700;
  const haut = sur === "crete" ? H + 40 : 60;
  const trace =
    sur === "crete"
      ? bosses(L, H * 0.76, 0, petit ? 6 : 10, petit ? 46 : 84, 11)
      : bosses(L, 0, 0, petit ? 9 : 14, petit ? 60 : 110, 5);

  return (
    <div ref={racine} className={`${styles.decor} ${styles.neigePosee}`} aria-hidden="true">
      {L > 0 && (
        <svg viewBox={`0 -40 ${L} ${haut}`} width={L} height={haut}>
          <path fill="#fffff8" d={trace} />
        </svg>
      )}
    </div>
  );
}
