"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { tailles } from "@/lib/tailles";
import type { Video } from "@/types/contenus";
import { mouvementReduit, position, suisDefilement, suisTaille } from "../animations/defilement";
import { TRACE_FLECHE } from "../ui/Fleche";
import { BoutonFilm } from "./BoutonFilm";
import styles from "./Vignette.module.css";

/** Une fois fermée, la vignette ne revient pas avant le prochain chargement du site. */
let masquee = false;

/**
 * Vignette vidéo de l'accueil, en bas à droite. Elle sort de l'écran pendant
 * l'ouverture, la liste des services et le passage au bleu, où elle gênerait.
 */
export function Vignette({ film }: { film: Video }) {
  const { image, titre, action, actionCourte } = film;
  const racine = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const page = racine.current!.parentElement!;
    const trouve = (nom: string) => page.querySelector<HTMLElement>(`[data-${nom}]`);
    const ouverture = trouve("ouverture");
    const services = trouve("services");
    const final = trouve("final");
    if (!ouverture || !services || !final) return;
    const calme = mouvementReduit();

    const suit = () => {
      const S = position();
      const H = innerHeight;
      const liste = services.getBoundingClientRect();
      const apresOuverture = S > ouverture.offsetHeight - H * 0.6;
      const avantFinal = final.getBoundingClientRect().top > H * 1.1;
      const surListe = liste.top < H * 0.8 && liste.bottom > H * 0.7;
      setVisible(!masquee && !calme.matches && apresOuverture && avantFinal && !surListe);
    };

    const finTaille = suisTaille(suit);
    const finDefilement = suisDefilement(suit);
    calme.addEventListener("change", suit);
    return () => {
      finTaille();
      finDefilement();
      calme.removeEventListener("change", suit);
      setVisible(false);
    };
  }, []);

  const masque = () => {
    masquee = true;
    setVisible(false);
  };

  return (
    <aside
      ref={racine}
      className={`${styles.vignette} ${visible ? styles.visible : ""}`.trim()}
      aria-label="Vidéo de présentation"
    >
      <BoutonFilm film={film} className={styles.voir}>
        <span className={styles.image}>
          {image && <Image src={image.src} alt="" width={96} height={96} sizes={tailles(96)} />}
          <svg viewBox="0 0 185 185" aria-hidden="true">
            <path fill="var(--fleche)" d={TRACE_FLECHE} />
          </svg>
        </span>
        <span>
          <b>{titre}</b>
          <span className={styles.longue}>{action}</span>
          <span className={styles.courte}>{actionCourte}</span>
        </span>
      </BoutonFilm>
      <button type="button" className={styles.fermer} aria-label="Masquer la vignette" onClick={masque}>
        ×
      </button>
    </aside>
  );
}
