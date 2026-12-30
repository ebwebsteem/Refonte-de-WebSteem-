"use client";

import { useEffect, useRef } from "react";
import { echelle, mouvementReduit } from "../animations/defilement";
import { TRACE_FLECHE } from "../ui/Fleche";
import styles from "./fetes.module.css";

type Genre = "neige" | "confetti" | "feu";
type Props = {
  genre: Genre;
  /** Devant le contenu de la section, sans gêner les clics */
  devant?: boolean;
};

/** Ce qui tombe ou éclate, dessiné image par image dans une toile de L × H pixels. */
type Spectacle = { avance: (dt: number) => void };

const COULEURS_PAPIER = ["#ff8442", "#ffd2b5", "#9bd0f8", "#fffff8", "#fe471f"];
/** Pointe de chaque branche, puis les deux autres rangs */
const COULEURS_FEU = [
  ["#fffff8", "#fffff8"],
  ["#fe471f", "#ffb98c"],
  ["#8fb0ff", "#fffff8"],
  ["#ffc06b", "#fffff8"],
];
const hasard = Math.random;
const parmi = <T,>(liste: T[]) => liste[Math.floor(hasard() * liste.length)];

function neige(x: CanvasRenderingContext2D, L: number, H: number): Spectacle {
  const flocon = (y: number) => ({
    x: hasard() * L,
    y,
    r: 1.2 + hasard() ** 2 * 4.2,
    a: hasard() * 7,
    v: 16 + hasard() * 30,
  });
  const flocons = Array.from({ length: Math.ceil(Math.min(110, L / 13)) }, () => flocon(hasard() * H));
  return {
    avance(dt) {
      x.fillStyle = "#fffff8";
      for (const f of flocons) {
        f.y += f.v * dt;
        f.a += dt;
        x.globalAlpha = 0.45 + f.r / 12;
        x.beginPath();
        x.arc(f.x + Math.sin(f.a * 0.7) * 14, f.y, f.r, 0, 7);
        x.fill();
        if (f.y > H + 8) Object.assign(f, flocon(-10));
      }
    },
  };
}

function confetti(x: CanvasRenderingContext2D, L: number, H: number, fleche: Path2D): Spectacle {
  const papier = (y: number) => ({
    x: hasard() * L,
    y,
    r: 5 + hasard() * 6,
    a: hasard() * 7,
    b: hasard() * 7,
    w: 1.2 + hasard() * 2.4,
    v: 22 + hasard() * 34,
    enFleche: hasard() > 0.55,
    couleur: parmi(COULEURS_PAPIER),
  });
  const papiers = Array.from({ length: Math.ceil(Math.min(64, L / 20)) }, () => papier(hasard() * H));
  return {
    avance(dt) {
      for (const f of papiers) {
        f.y += f.v * dt;
        f.a += dt * f.w;
        f.b += dt * f.w * 1.7;
        x.globalAlpha = 0.92;
        x.fillStyle = f.couleur;
        x.save();
        x.translate(f.x + Math.sin(f.a * 0.8) * 22, f.y);
        x.rotate(f.a);
        x.scale(1, 0.25 + Math.abs(Math.cos(f.b)) * 0.75);
        if (f.enFleche) {
          x.scale(f.r / 95, f.r / 95);
          x.translate(-108, -78);
          x.fill(fleche);
        } else x.fillRect(-f.r / 2, -f.r * 0.3, f.r, f.r * 0.6);
        x.restore();
        if (f.y > H + 16) Object.assign(f, papier(-16));
      }
    },
  };
}

function feu(x: CanvasRenderingContext2D, L: number, H: number, fleche: Path2D, devant: boolean): Spectacle {
  type Branche = { x: number; y: number; angle: number; vitesse: number; age: number; couleur: string };
  let branches: Branche[] = [];
  let prochain = 0;
  const couche = H <= 500;
  const petit = L < 700 && !couche;
  /** Téléphone avec les barres du navigateur : la seule place libre est à droite du bouton, ou sous le lien */
  const serre = petit && !devant && H < 800;
  const libre = (L <= 413 ? 400 : 480) / H;

  function bouquet(cx: number, cy: number, age = 0.1) {
    const nombre = 3 * Math.floor(13 + hasard() * 6);
    const force = (couche ? H * 1.3 : Math.min(L, 900)) * (0.11 + hasard() * 0.07);
    const [pointe, reste] = parmi(COULEURS_FEU);
    for (let i = 0; i < nombre; i++) {
      branches.push({
        x: cx,
        y: cy,
        angle: (i / nombre) * 6.283,
        vitesse: force * [1.06, 0.74, 0.42][i % 3],
        age,
        couleur: i % 3 ? reste : pointe,
      });
    }
  }

  /** Les bouquets éclatent là où il n'y a pas de texte. */
  function place(): [number, number] {
    if (serre) return [L * (0.84 + hasard() * 0.12), H * libre + hasard() * 30];
    if (petit) return [L * (0.55 + hasard() * 0.42), H * (devant ? 0.05 + hasard() * 0.2 : 0.53 + hasard() * 0.12)];
    if (devant) return [L * (0.62 + hasard() * 0.34), H * (0.12 + hasard() * 0.22 + (hasard() > 0.5 ? 0.5 : 0))];
    if (couche) return [L * (0.74 + hasard() * 0.22), H * (0.14 + hasard() * 0.4)];
    return [L * (0.5 + hasard() * 0.47), H * (0.1 + hasard() * 0.34)];
  }

  // Bouquets déjà ouverts à l'arrivée : ce sont les seuls en mouvement réduit
  const depart = petit
    ? [[0.84, devant ? 0.14 : serre ? libre : 0.57, 0.6]]
    : devant
      ? [
          [0.9, 0.22, 0.62],
          [0.7, 0.84, 0.5],
        ]
      : couche
        ? [[0.86, 0.36, 0.6]]
        : [
            [0.94, 0.36, 0.62],
            [0.6, 0.19, 0.5],
            [0.78, 0.1, 0.8],
          ];
  for (const [a, b, age] of depart) bouquet(L * a, H * b, age);

  return {
    avance(dt) {
      for (const e of branches) {
        e.age += dt * 0.62;
        const trainee = Math.max(0, e.age - 0.16);
        const longueur = (age: number) => e.vitesse * (1 - (1 - Math.min(1, age)) ** 3);
        const fin = longueur(e.age);
        const debut = longueur(trainee);
        const px = e.x + Math.cos(e.angle) * fin;
        const py = e.y + Math.sin(e.angle) * fin + e.age * e.age * 34;
        const s = 0.1 * (1 - e.age * 0.45);
        x.globalAlpha = Math.max(0, Math.min(1, (1.25 - e.age) * 1.5));
        x.fillStyle = x.strokeStyle = e.couleur;
        x.lineWidth = 1.6;
        x.beginPath();
        x.moveTo(e.x + Math.cos(e.angle) * debut, e.y + Math.sin(e.angle) * debut + trainee ** 2 * 34);
        x.lineTo(px, py);
        x.stroke();
        x.save();
        x.translate(px, py);
        x.rotate(e.angle + Math.PI / 4);
        x.scale(s, s);
        x.translate(-108, -78);
        x.fill(fleche);
        x.restore();
      }
      branches = branches.filter((e) => e.age < 1.25);
      prochain -= dt;
      if (dt && prochain < 0) {
        bouquet(...place());
        prochain = 0.9 + hasard() * 0.9;
      }
    },
  };
}

/**
 * Neige, confettis ou feu d'artifice. L'animation s'arrête dès que la section
 * sort de l'écran ou que l'onglet est caché. En mouvement réduit, l'image est fixe.
 */
export function ToileFete({ genre, devant = false }: Props) {
  const toile = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canevas = toile.current!;
    const hote = canevas.parentElement!;
    const x = canevas.getContext("2d")!;
    const calme = mouvementReduit();
    const fleche = new Path2D(TRACE_FLECHE);
    let spectacle: Spectacle | undefined;
    let L = 0;
    let H = 0;
    let D = 1;
    let image = 0;
    let avant = 0;
    let vu = false;

    function peint(dt: number) {
      x.setTransform(D, 0, 0, D, 0, 0);
      x.clearRect(0, 0, L, H);
      spectacle?.avance(dt);
      x.globalAlpha = 1;
    }

    function taille() {
      const cadre = hote.getBoundingClientRect();
      const net = Math.min(2, devicePixelRatio || 1);
      // Le dessin garde ses dimensions d'un écran de 1440 ; sur un grand écran, tout est agrandi ensemble
      const e = echelle();
      D = net * e;
      L = cadre.width / e;
      H = cadre.height / e;
      canevas.width = cadre.width * net;
      canevas.height = cadre.height * net;
      if (genre === "neige") spectacle = neige(x, L, H);
      else if (genre === "confetti") spectacle = confetti(x, L, H, fleche);
      else spectacle = feu(x, L, H, fleche, devant);
      peint(0);
    }

    function tourne(t: number) {
      image = 0;
      if (!vu || document.hidden || calme.matches) return;
      peint(Math.min(0.05, (t - avant) / 1000));
      avant = t;
      image = requestAnimationFrame(tourne);
    }

    function part() {
      if (image || !vu || document.hidden || calme.matches) return;
      avant = performance.now();
      image = requestAnimationFrame(tourne);
    }

    const vue = new IntersectionObserver((entrees) => {
      vu = entrees[entrees.length - 1].isIntersecting;
      part();
    });
    const dimensions = new ResizeObserver(taille);
    vue.observe(hote);
    dimensions.observe(hote);
    document.addEventListener("visibilitychange", part);
    calme.addEventListener("change", part);
    return () => {
      vue.disconnect();
      dimensions.disconnect();
      document.removeEventListener("visibilitychange", part);
      calme.removeEventListener("change", part);
      cancelAnimationFrame(image);
    };
  }, [genre, devant]);

  const classes = [styles.decor, styles.toileFete, devant && styles.premierPlan];
  return <canvas ref={toile} className={classes.filter(Boolean).join(" ")} aria-hidden="true" />;
}
