"use client";

/**
 * Ouverture de l'accueil : la photo est découpée dans la flèche du logo, qui
 * s'ouvre au défilement jusqu'à remplir l'écran. Tout est calculé à partir de la
 * position de défilement, donc l'effet se rejoue à l'envers en remontant.
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { LienTexte, Visuel } from "@/types/contenus";
import { mouvementReduit, suisDefilement, suisTaille } from "../animations/defilement";
import { doux, mix, serre } from "../animations/geometrie";
import { Decor } from "../fetes/Decor";
import { BoutonLien } from "../ui/Bouton";
import { Lien } from "../ui/Lien";
import relief from "../ui/relief.module.css";
import texteCommun from "../ui/texte.module.css";
import tons from "../ui/tons.module.css";
import styles from "./Ouverture.module.css";

type Props = {
  titre: string;
  intro: string;
  action: LienTexte | null;
  lien: LienTexte | null;
  photo: Visuel | null;
  ecrans: Visuel[];
  /** Carte qui apparaît une fois la photo ouverte */
  recit: { titre: string; texte: string; action: LienTexte | null };
};

/** Contour de la flèche du logo, dans un carré de 1, et point autour duquel elle grandit. */
const POINTE = [
  [1, 0],
  [0, 0.4865],
  [0.454, 0.5514],
  [0.47, 1],
];
const CENTRE = [0.66, 0.36];
/** Photo : proportions, et point à garder visible. */
const RATIO = 1908 / 1141;
const VISAGE = [0.36, 0.46];
/** Durée d'affichage de chaque site sur l'écran de l'ordinateur. */
const PAUSE = 2600;

/** Largeur de la photo ouverte : elle dépasse de l'écran sur les côtés ou en bas. */
const TAILLES_PHOTO = "(max-width: 800px) max(130vw, 218vh), max(100vw, 168vh)";
const TAILLES_ECRAN = "(max-width: 800px) max(58vw, 96vh), max(45vw, 74vh)";

export function Ouverture({ titre, intro, action, lien, photo, ecrans, recit }: Props) {
  const fenetre = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const place = useRef<HTMLDivElement>(null);
  const mots = useRef<HTMLDivElement>(null);
  const vue = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLDivElement>(null);
  const ombre = useRef<HTMLElement>(null);
  const plan = useRef<HTMLElement>(null);
  const coupe = useRef<HTMLElement>(null);
  const [ouverte, setOuverte] = useState(false);
  const [ecran, setEcran] = useState(0);

  useEffect(() => {
    // Relevés une seule fois : quand on quitte la page, React vide les refs avant d'arrêter les abonnements
    const noeud = {
      fenetre: fenetre.current!,
      scene: scene.current!,
      place: place.current!,
      mots: mots.current!,
      vue: vue.current!,
      toile: toile.current!,
      ombre: ombre.current!,
      plan: plan.current!,
      coupe: coupe.current!,
    };
    const calme = mouvementReduit();
    let dessine = () => {};

    /** Relève la place de la flèche et de la photo. À refaire quand la page change de taille. */
    function mesure() {
      const r = noeud.place.getBoundingClientRect();
      const o = noeud.scene.getBoundingClientRect();
      const W = noeud.scene.clientWidth;
      const H = noeud.scene.clientHeight;
      if (!W) return;
      // Sur un téléphone couché, la photo se cadre comme sur un ordinateur
      const petit = W < 800 && H > 500;

      // La flèche : du carré réservé à côté du texte jusqu'à couvrir tout l'écran
      const S = r.width;
      const x = r.left - o.left;
      const y = r.top - o.top;
      const S1 = Math.hypot(W, H) / 2 / 0.125;

      // La photo : de la flèche jusqu'au plein écran, sans jamais laisser de vide
      const w1 = Math.max(W, H * RATIO) * (petit ? 1.3 : 1);
      const h1 = w1 / RATIO;
      const depart = { x: x + 0.2 * S, y: y + 0.07 * S, w: 1.55 * S };
      const arrivee = {
        x: serre(W * 0.4 - w1 * VISAGE[0], W - w1, 0),
        y: serre(H * (petit ? 0.3 : 0.42) - h1 * VISAGE[1], H - h1, 0),
        w: w1,
      };
      noeud.toile.style.width = `${W}px`;

      dessine = () => {
        const p = calme.matches ? 0 : serre(-noeud.fenetre.getBoundingClientRect().top / (H * 1.35));
        const e = doux(p);
        const t = S * (S1 / S) ** e;
        const k = Math.min(1, e / 0.6);
        const cx = mix(x + CENTRE[0] * S, W / 2, k);
        const cy = mix(y + CENTRE[1] * S, H / 2, k);
        const fleche = (dx: number, dy: number, z = 1) =>
          `polygon(${POINTE.map(
            ([a, b]) =>
              `${(cx + dx * S + (a - CENTRE[0]) * t * z).toFixed(1)}px ${(cy + dy * S + (b - CENTRE[1]) * t * z).toFixed(1)}px`,
          ).join(",")})`;

        noeud.vue.style.clipPath = p >= 1 ? "none" : fleche(0, 0);
        // Derrière la photo : la flèche rouge, puis une plus grande, ton sur ton
        noeud.ombre.style.clipPath = fleche(-0.045, 0.05);
        noeud.plan.style.clipPath = fleche(-0.08, 0.13, 1.06);
        // Le bord taillé s'efface quand la flèche s'ouvre
        noeud.coupe.style.setProperty("--k", k.toFixed(3));

        // La photo est en place avant que le bas de l'écran se découvre. Elle couvre la
        // flèche à droite et en bas ; à gauche et en haut, son ciel se prolonge dans le fond.
        const q = Math.min(1, k * 1.3);
        const w = mix(depart.w, arrivee.w, q);
        const h = w / RATIO;
        const [a, b] = VISAGE;
        const fx = mix(depart.x, arrivee.x, q) + a * w;
        const fy = mix(depart.y, arrivee.y, q) + b * h;
        const droite = Math.min(W, cx + 0.34 * t);
        const bas = Math.min(H, cy + 0.64 * t);
        const z = Math.max(
          1,
          (droite - fx) / ((1 - a) * w),
          ((bas - fy) / ((1 - b) * h)) * (k > 0.2 ? 1 : 0.97),
        );
        noeud.toile.style.transform = `translate(${fx - a * w * z}px,${fy - b * h * z}px) scale(${(w * z) / W})`;

        const texte = noeud.mots.style;
        texte.opacity = String(Math.max(0, 1 - p * 4));
        texte.transform = `translateY(${-p * 90}px)`;
        texte.visibility = p > 0.26 ? "hidden" : "";
        setOuverte(p > 0.93);
      };
      dessine();
    }

    const finTaille = suisTaille(mesure);
    const finDefilement = suisDefilement(() => dessine());
    calme.addEventListener("change", mesure);
    return () => {
      finTaille();
      finDefilement();
      calme.removeEventListener("change", mesure);
    };
  }, []);

  // L'écran de l'ordinateur montre des sites de clients : deux tours, puis il s'arrête
  useEffect(() => {
    const calme = mouvementReduit();
    const etapes = ecrans.length + 1;
    let tour = 0;
    const minuteur = setInterval(() => {
      if (calme.matches || document.hidden || scrollY > innerHeight * 2.4) return;
      tour++;
      setEcran(tour % etapes);
      if (tour >= etapes * 2) clearInterval(minuteur);
    }, PAUSE);
    return () => clearInterval(minuteur);
  }, [ecrans.length]);

  return (
    <section ref={fenetre} className={styles.fenetre} data-ouverture="">
      <div ref={scene} className={styles.scene}>
        <i className={`${relief.relief} ${styles.relief}`} />
        <Decor place="ciel" />
        <i ref={plan} className={styles.plan} />
        <i ref={ombre} className={styles.ombre} />
        <div ref={vue} className={styles.vue}>
          <div ref={toile} className={styles.toile}>
            {photo && (
              <Image src={photo.src} alt={photo.alt} fill sizes={TAILLES_PHOTO} loading="eager" fetchPriority="high" />
            )}
            {ecrans.map(({ src, alt }, rang) => (
              <Image
                key={src}
                className={`${styles.ecran} ${rang === ecran - 1 ? styles.visible : ""}`.trim()}
                src={src}
                alt={alt}
                width={840}
                height={570}
                sizes={TAILLES_ECRAN}
              />
            ))}
          </div>
        </div>

        <div className={`${styles.accroche} ${tons.surBleu}`}>
          <div ref={mots}>
            <h1>{titre}</h1>
            {intro && <p className={texteCommun.intro}>{intro}</p>}
            <div className={texteCommun.gestes}>
              {action && <BoutonLien href={action.href}>{action.texte}</BoutonLien>}
              {lien && <Lien href={lien.href}>{lien.texte}</Lien>}
            </div>
          </div>
          <div ref={place} className={styles.place} />
        </div>
        <i ref={coupe} className={styles.coupe}>
          <Decor place="sol" />
          <Decor place="devant" />
          <b />
        </i>
        <Decor place="neige" />
      </div>

      {(recit.titre || recit.texte) && (
        <div className={styles.cadreRecit}>
          <div className={`${styles.recit} ${ouverte ? styles.visible : ""}`.trim()}>
            {recit.titre && <h2>{recit.titre}</h2>}
            {recit.texte && <p>{recit.texte}</p>}
            {recit.action && <BoutonLien href={recit.action.href}>{recit.action.texte}</BoutonLien>}
          </div>
        </div>
      )}
    </section>
  );
}
