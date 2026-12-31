"use client";

/**
 * Le parcours de l'accueil : la flèche rouge qui guide le visiteur, le service
 * mis en avant et le fond qui devient bleu avant « On en parle ? ».
 *
 * Les sections restent des Server Components. Elles signalent seulement leurs
 * points d'arrêt par des attributs, que ce composant lit dans la page :
 * - data-ouverture, data-services, data-service : l'ouverture et la liste épinglée ;
 * - data-halte="135" : une place où la flèche se pose, avec son angle ;
 * - data-avant-final, data-final : la section qui s'efface, puis la dernière.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Decor } from "../fetes/Decor";
import { TRACE_FLECHE } from "../ui/Fleche";
import { echelle, mouvementReduit, position, suisDefilement, suisTaille } from "./defilement";
import { angle, doux, mix, serre } from "./geometrie";
import styles from "./Parcours.module.css";

/** Place de la flèche à l'écran : centre, taille et rotation. */
type Lieu = { x: number; y: number; t: number; r: number };
/** Entre deux positions de défilement, la flèche est à un endroit donné. */
type Arret = { de: number; a: number; lieu: (S: number) => Lieu };

type EtatParcours = {
  /** Rang du service mis en avant */
  actif: number;
  /** Vise un service à la souris ou au clavier ; -1 : le défilement reprend la main */
  vise: (rang: number) => void;
};

const Contexte = createContext<EtatParcours>({ actif: 0, vise: () => {} });
export const useParcours = () => useContext(Contexte);

export function Parcours({ children }: { children: React.ReactNode }) {
  const racine = useRef<HTMLDivElement>(null);
  const guide = useRef<SVGSVGElement>(null);
  const viser = useRef<(rang: number) => void>(() => {});
  const [actif, setActif] = useState(0);
  const vise = useCallback((rang: number) => viser.current(rang), []);

  useEffect(() => {
    const page = racine.current!;
    const fleche = guide.current!;
    const calme = mouvementReduit();
    const trouve = (nom: string) => page.querySelector<HTMLElement>(`[data-${nom}]`);
    const zone = trouve("services");
    const ouverture = trouve("ouverture");
    const final = trouve("final");
    const avantFinal = trouve("avant-final");
    const liens = [...page.querySelectorAll<HTMLElement>("[data-service]")];
    const logo = document.querySelector("[data-logo-tete] svg");
    if (!zone || !ouverture || !final || !logo || !liens.length) return;

    let arrets: Arret[] = [];
    let agrandi = 1;
    /** Position de défilement où la liste commence, puis longueur de son parcours */
    let services = { haut: 0, long: 1 };
    let fin = { de: 0, a: 1 };

    // survol : ligne visée ; ligne : position de la flèche ;
    // part : 0 = elle suit le défilement, 1 = elle suit la souris
    let survol = -1;
    let ligne = 0;
    let part = 0;
    let anime = 0;

    const dernier = liens.length - 1;
    const avancee = (S: number) => serre((S - services.haut) / services.long) * liens.length;

    /** Relève la place de chaque arrêt. À refaire quand la page change de taille. */
    function prepare() {
      arrets = [];
      if (calme.matches) return;
      agrandi = echelle();
      const H = innerHeight;
      const y0 = scrollY;
      const haut = (e: Element) => e.getBoundingClientRect().top + y0;
      const sortie = haut(ouverture!) + ouverture!.offsetHeight - H;
      const h0 = haut(zone!);
      const L = zone!.offsetHeight - H;
      const lg = logo!.getBoundingClientRect();
      const tete = logo!.closest("header")!.offsetHeight;
      services = { haut: h0, long: L };
      // Téléphone couché : la liste défile avec la page, le service en cours est celui du milieu de l'écran
      const libre = getComputedStyle(zone!.firstElementChild!).position !== "sticky";
      if (libre) {
        const debut = haut(liens[0]);
        services = { haut: debut - H / 2, long: haut(liens[dernier]) + liens[dernier].offsetHeight - debut };
      }

      // Départ : la flèche du logo
      arrets.push({
        de: 0,
        a: sortie + H * 0.15,
        lieu: () => ({ x: lg.left + lg.width * 0.905, y: tete / 2, t: lg.width * 0.205, r: 0 }),
      });

      // La liste des services, ligne après ligne
      arrets.push({
        de: services.haut - (libre ? 0 : H * 0.04),
        a: services.haut + services.long,
        lieu: (S) => {
          const k = avancee(S) - 0.5;
          const i = serre(Math.floor(k), 0, dernier);
          const q = doux(serre(((k < 0 ? 0 : k - i) - 0.32) / 0.36));
          const cadre = (n: number) => liens[Math.min(n, dernier)].getBoundingClientRect();
          const A = cadre(i);
          const auDefilement = mix(A.top, cadre(i + 1).top, q);
          const aLaSouris = mix(cadre(Math.floor(ligne)).top, cadre(Math.floor(ligne) + 1).top, ligne % 1);
          const v = part ? serre((survol < 0 ? 0 : survol - ligne) * 1.5, -1, 1) : 0;
          // Entre deux lignes, elle pique vers la suivante, puis se redresse face au nom
          return {
            x: A.left + A.height * 0.366,
            y: mix(auDefilement, aLaSouris, part) + A.height / 2,
            t: A.height * 0.44,
            r: 45 + mix(Math.sin(Math.PI * q) * 60, v * 60, part),
          };
        },
      });

      // Les places réservées à côté des titres
      for (const halte of page.querySelectorAll<HTMLElement>("[data-halte]")) {
        const b = halte.getBoundingClientRect();
        const x = b.left + b.width / 2;
        const y = b.top + y0 + b.height / 2;
        const s = y - H * 0.42;
        const r = Number(halte.dataset.halte);
        arrets.push({ de: s - H * 0.13, a: s + H * 0.2, lieu: (S) => ({ x, y: y - S, t: b.width, r }) });
      }

      const f = haut(final!);
      fin = { de: f - H * 0.8, a: f - H * 0.1 };
    }

    /** Place de la flèche pour une position de défilement. Rien d'autre n'entre en compte. */
    function trajet(S: number): Lieu {
      let k = arrets.findIndex((h) => S <= h.a);
      if (k < 0) k = arrets.length;
      const h = arrets[k];
      if (h && S >= h.de) return h.lieu(S);

      const W = innerWidth;
      const H = innerHeight;
      const p = arrets[k - 1];
      if (!h) return p.lieu(S);
      const de = p.a;
      const a = h.de;
      const A = p.lieu(de);
      const B = h.lieu(a);
      if (a <= de) return B;

      const t = serre((S - de) / (a - de));
      const va = (U: Lieu, V: Lieu, q: number, qx = q): Lieu => ({
        x: mix(U.x, V.x, qx),
        y: mix(U.y, V.y, q),
        t: mix(U.t, V.t, q),
        r: mix(U.r, angle(U.r, V.r), q),
      });

      // Long trajet : elle passe par la marge pour ne jamais gêner la lecture
      if (a - de > H * 0.8) {
        const g = serre(W * 0.056, 20, 80 * agrandi);
        const M: Lieu = { x: W - g / 2, y: H * 0.5, t: Math.max(16, g * 0.55), r: 135 };
        const z = 1 / Math.max(3, ((a - de) / H) * 1.6);
        if (t < z) return va(A, M, doux(t / z), doux(serre((t / z) * 2.6)));
        if (t > 1 - z) return va(M, B, doux((t - 1 + z) / z), doux(serre(((t - 1 + z) / z) * 2.6 - 1.6)));
        return M;
      }

      const e = doux(t);
      const r1 = angle(A.r, (Math.atan2(B.y - A.y || 1, B.x - A.x) * 180) / Math.PI + 45);
      const v = Math.sin(Math.PI * t);
      return {
        x: mix(A.x, B.x, e) + Math.sin(Math.PI * e) * W * 0.07 * (k % 2 ? 1 : -1),
        y: mix(A.y, B.y, e),
        t: mix(A.t, B.t, e) * (1 - 0.25 * v),
        r: t < 0.5 ? mix(A.r, r1, doux(t * 2)) : mix(r1, angle(r1, B.r), doux(t * 2 - 1)),
      };
    }

    function dessine() {
      if (!arrets.length) return;
      const S = position();
      setActif(survol >= 0 ? survol : serre(Math.floor(avancee(S)), 0, dernier));

      // Le fond passe du blanc au bleu et le texte blanc apparaît avec lui ; la flèche reste rouge
      const p = Math.round(doux(serre((S - fin.de) / (fin.a - fin.de))) * 1000) / 10;
      page.style.background = p ? `color-mix(in oklab, var(--bleu) ${p}%, var(--blanc))` : "";
      final!.style.setProperty("--p", String(p / 100));
      if (avantFinal) avantFinal.style.opacity = String(1 - serre((p - 25) / 45));

      const g = trajet(S);
      fleche.style.visibility = S <= arrets[0].a ? "hidden" : "visible";
      fleche.style.transform = `translate(${(g.x - 150).toFixed(1)}px,${(g.y - 150).toFixed(1)}px) rotate(${g.r.toFixed(1)}deg) scale(${(g.t / 300).toFixed(4)})`;
    }

    /** Glisse vers la ligne visée, image après image, puis s'arrête. */
    function glisse() {
      anime = 0;
      const but = survol < 0 ? 0 : 1;
      if (but) ligne = part < 0.02 ? serre(avancee(position()) - 0.5, 0, dernier) : ligne + (survol - ligne) * 0.2;
      part += (but - part) * 0.2;
      if (but && part < 0.02) part = 0.03;
      if (Math.abs(but - part) < 0.004) part = but;
      if (but && Math.abs(survol - ligne) < 0.004) ligne = survol;
      dessine();
      if (part !== but || (but && ligne !== survol)) anime = requestAnimationFrame(glisse);
    }

    viser.current = (rang) => {
      if (rang === survol) return;
      survol = rang;
      if (!calme.matches) anime ||= requestAnimationFrame(glisse);
      else if (rang >= 0) setActif(rang); // mouvement réduit : le service change sans déplacement
    };

    function remetAZero() {
      cancelAnimationFrame(anime);
      anime = 0;
      survol = -1;
      part = 0;
      fleche.style.visibility = "hidden";
      page.style.background = "";
      final!.style.removeProperty("--p");
      if (avantFinal) avantFinal.style.opacity = "";
    }

    function repart() {
      remetAZero();
      prepare();
      dessine();
    }

    const finTaille = suisTaille(repart);
    const finDefilement = suisDefilement(dessine);
    calme.addEventListener("change", repart);
    return () => {
      finTaille();
      finDefilement();
      calme.removeEventListener("change", repart);
      viser.current = () => {};
      remetAZero();
    };
  }, []);

  return (
    <Contexte value={{ actif, vise }}>
      <div ref={racine}>{children}</div>
      <svg ref={guide} className={styles.guide} viewBox="0 0 185 185" aria-hidden="true">
        <Decor place="traine" />
        <path d={TRACE_FLECHE} />
      </svg>
    </Contexte>
  );
}
