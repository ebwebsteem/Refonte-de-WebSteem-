/** Dessins des fêtes. Tous partent de la flèche du logo. */
import { useId } from "react";
import { TRACE_FLECHE } from "../ui/Fleche";
import { variables } from "./elements";
import styles from "./fetes.module.css";

const TRACE_CHAUVE =
  "M0 74 12 60 15 86 185 0 87 185 84 104 13 97 0 130-13 97-84 104-87 185-185 0-15 86-12 60z";

/** Chauve-souris seule, à placer dans un dessin existant. */
export const AileChauve = () => <path d={TRACE_CHAUVE} />;

export const Chauve = () => (
  <svg viewBox="-190 -5 380 195">
    <path d={TRACE_CHAUVE} />
  </svg>
);

export const Citrouille = () => (
  <svg viewBox="0 -26 200 186">
    <path d="M92-22 114-26 112 14 90 14z" fill="#2f5d4c" />
    <g fill="#d95a1b">
      <ellipse cx="36" cy="82" rx="36" ry="62" />
      <ellipse cx="164" cy="82" rx="36" ry="62" />
    </g>
    <g fill="#ec6c26">
      <ellipse cx="66" cy="82" rx="40" ry="72" />
      <ellipse cx="134" cy="82" rx="40" ry="72" />
    </g>
    <ellipse cx="100" cy="82" rx="36" ry="76" fill="#f98039" />
    <g className={styles.lueur} fill="#ffe08a">
      <path transform="translate(86 46) scale(-.26 .26)" d={TRACE_FLECHE} />
      <path transform="translate(114 46) scale(.26)" d={TRACE_FLECHE} />
      <path d="M38 100 62 108 76 98 88 110 100 100 112 110 124 98 138 108 162 100 142 134 124 126 112 140 100 128 88 140 76 126 58 134z" />
    </g>
  </svg>
);

/** Toile d'araignée accrochée dans le coin en haut à droite. */
export function ToileAraignee() {
  const angles = [0, 18, 36, 54, 72, 90];
  const enRadians = (degres: number) => (degres * Math.PI) / 180;
  const fil = (r: number) =>
    angles
      .map((degres, i) => {
        const x = 400 - r * Math.cos(enRadians(degres));
        const y = r * Math.sin(enRadians(degres));
        if (i === 0) return `M${x} ${y}`;
        const milieu = enRadians(degres - 9);
        const creux = `${(400 - r * 0.86 * Math.cos(milieu)).toFixed(1)} ${(r * 0.86 * Math.sin(milieu)).toFixed(1)}`;
        return `Q${creux} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join("");
  return (
    <svg viewBox="0 0 400 400">
      <g fill="none" stroke="#fffff8" strokeWidth="1.6">
        {angles.map((degres) => (
          <path
            key={degres}
            d={`M400 0 ${400 - 420 * Math.cos(enRadians(degres))} ${420 * Math.sin(enRadians(degres))}`}
          />
        ))}
        {[70, 125, 185, 250, 320, 390].map((r) => (
          <path key={r} d={fil(r)} />
        ))}
      </g>
    </svg>
  );
}

export const Araignee = () => (
  <svg viewBox="-30 -30 60 60">
    <g fill="none" stroke="#0b1029" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M-6-4-18-14-24-2M-7 0-22-4-27 9M-7 4-20 8-22 20M-5 8-13 16-12 26M6-4 18-14 24-2M7 0 22-4 27 9M7 4 20 8 22 20M5 8 13 16 12 26" />
    </g>
    <circle r="6" cy="-7" fill="#0b1029" />
    <ellipse cy="5" rx="9" ry="11" fill="#0b1029" />
    <path transform="translate(-4 0) scale(.045)" fill="#fe471f" d={TRACE_FLECHE} />
  </svg>
);

/** Étages du sapin, de bas en haut : bas, demi-largeur, hauteur. */
const ETAGES = [
  [176, 58, 66],
  [122, 46, 56],
  [72, 34, 72],
];
const LAMPES = [
  [48, 46],
  [70, 58],
  [40, 92],
  [76, 98],
  [58, 108],
  [30, 146],
  [62, 152],
  [88, 142],
];

export const Sapin = ({ decore = false }: { decore?: boolean }) => (
  <svg viewBox="0 -34 120 234">
    <path d="M52 170h16v30H52z" fill="#5a3a26" />
    {ETAGES.map(([b, l, h]) => (
      <g key={b}>
        <path d={`M60 ${b - h} ${60 - l} ${b} 60 ${b + 6}z`} fill="#1d4a43" />
        <path d={`M60 ${b - h} ${60 + l} ${b} 60 ${b + 6}z`} fill="#2c665a" />
        <path
          d={`M${60 - l} ${b} ${60 - l * 0.72} ${b - h * 0.28} ${60 - l * 0.3} ${b - 2} 60 ${b - h * 0.2} ${60 + l * 0.3} ${b - 2} ${60 + l * 0.72} ${b - h * 0.28} ${60 + l} ${b} 60 ${b + 6}z`}
          fill="#fffff8"
        />
      </g>
    ))}
    {decore && (
      <>
        <path transform="translate(42 -26) scale(.2)" fill="#fe471f" d={TRACE_FLECHE} />
        {LAMPES.map(([x, y], i) => (
          <circle
            key={i}
            className={styles.lampe}
            style={variables({ i })}
            cx={x}
            cy={y}
            r="4.2"
            fill={["#ffb35c", "#fe471f", "#9bd0f8"][i % 3]}
          />
        ))}
      </>
    )}
  </svg>
);

/** Montagnes derrière la crête, enneigées ou non. */
export const Monts = ({ loin, pres, neige }: { loin: string; pres: string; neige?: boolean }) => (
  <svg viewBox="0 0 1440 420" preserveAspectRatio="xMaxYMax slice">
    <path
      fill={loin}
      d="M0 340 120 306 230 330 380 286 520 318 700 250 820 296 960 196 1070 262 1180 130 1290 226 1380 160 1440 206V420H0z"
    />
    {neige && (
      <path
        fill="#fffff8"
        d="M960 196 926 220 944 218 960 232 976 218 994 217zM1180 130 1134 173 1156 168 1176 190 1196 164 1222 178 1220 165zM1380 160 1346 185 1364 184 1380 198 1396 182 1408 185zM700 250 668 264 686 264 700 274 716 262 726 263zM380 286 350 296 368 296 382 304 396 296 404 294z"
      />
    )}
    <path
      fill={pres}
      d="M0 372 180 338 320 362 500 330 660 352 860 292 1000 330 1120 262 1250 316 1350 268 1440 300V420H0z"
    />
  </svg>
);

const TRACE_OEUF = "M50 0C78 0 100 46 100 78c0 30-22 52-50 52S0 108 0 78C0 46 22 0 50 0z";
const SEMIS = [
  [8, 40],
  [48, 28],
  [28, 72],
  [68, 62],
  [6, 96],
  [50, 98],
];

type Motif = "bandes" | "vagues" | "semis" | "fleche";

function MotifOeuf({ motif, couleur }: { motif: Motif; couleur: string }) {
  if (motif === "bandes") {
    return <path d="M-10 52 110 30V52L-10 74zM-10 88 110 66V76L-10 98z" fill={couleur} />;
  }
  if (motif === "vagues") {
    return (
      <path
        d="M-6 40Q22 24 52 40T108 34M-6 58Q22 42 52 58T108 52M-6 76Q22 60 52 76T108 70M-6 94Q22 78 52 94T108 88"
        fill="none"
        stroke={couleur}
        strokeWidth="5"
      />
    );
  }
  if (motif === "semis") {
    return SEMIS.map(([x, y]) => (
      <path key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(.14)`} d={TRACE_FLECHE} fill={couleur} />
    ));
  }
  return <path transform="translate(14 36) scale(.42)" d={TRACE_FLECHE} fill={couleur} />;
}

export function OeufPeint({ fond, couleur, motif }: { fond: string; couleur: string; motif: Motif }) {
  const decoupe = useId();
  return (
    <svg viewBox="0 0 100 130">
      <clipPath id={decoupe}>
        <path d={TRACE_OEUF} />
      </clipPath>
      <path d={TRACE_OEUF} fill={fond} />
      <g clipPath={`url(#${decoupe})`}>
        <MotifOeuf motif={motif} couleur={couleur} />
      </g>
    </svg>
  );
}

export const Herbe = () => (
  <svg viewBox="0 0 120 60">
    <path
      fill="#5c9a62"
      d="M8 60 0 18 20 60zM20 60 22 4 34 60zM34 60 48 14 48 60zM50 60 62 0 64 60zM66 60 84 16 80 60zM80 60 98 6 94 60zM94 60 118 24 108 60z"
    />
    <path fill="#3f7c4c" d="M14 60 12 32 26 60zM42 60 38 24 54 60zM72 60 74 26 86 60z" />
  </svg>
);

export const Lapin = () => (
  <svg viewBox="0 0 130 210">
    <g className={`${styles.oreille} ${styles.gauche}`}>
      <path d="M40 122C6 92 2 34 22 4c26 22 40 76 34 114z" fill="#fffff8" />
      <path d="M40 106C20 84 16 44 24 24c14 20 22 56 20 80z" fill="#ffb98c" />
    </g>
    <g className={styles.oreille}>
      <path d="M90 122c34-30 38-88 18-118C82 26 68 80 74 118z" fill="#fffff8" />
      <path d="M90 106c20-22 24-62 16-82-14 20-22 56-20 80z" fill="#ffb98c" />
    </g>
    <ellipse cx="65" cy="156" rx="48" ry="50" fill="#fffff8" />
    <g fill="#141c3f">
      <circle cx="46" cy="146" r="5" />
      <circle cx="84" cy="146" r="5" />
    </g>
    <path d="M57 162h16l-8 9z" fill="#ff8442" />
  </svg>
);

/** Guirlande de fanions bleu, blanc, rouge. */
export function Fanions() {
  const hauteur = (t: number) => 6 + 34 * 4 * t * (1 - t);
  return (
    <svg viewBox="0 0 3840 90" preserveAspectRatio="xMinYMin meet">
      {Array.from({ length: 8 }, (_, i) => i * 480).map((x0) => (
        <g key={x0}>
          <path d={`M${x0} 6Q${x0 + 240} 74 ${x0 + 480} 6`} fill="none" stroke="#141c3f" strokeWidth="2" />
          {Array.from({ length: 9 }, (_, i) => {
            const t = (i + 0.5) / 9;
            const x = x0 + 480 * t;
            return (
              <path
                key={i}
                className={styles.fanion}
                style={variables({ i })}
                d={`M${x - 17} ${hauteur(t - 0.035)}L${x + 17} ${hauteur(t + 0.035)}L${x + 3} ${hauteur(t) + 40}z`}
                fill={["#0f1c6e", "#fffff8", "#e8311f"][i % 3]}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

const AVIONS = [
  [0, 0],
  [-46, -19],
  [-46, 19],
  [-92, -38],
  [-92, 0],
  [-92, 38],
];
const FUMEES = ["#fffff8", "#5f8dff", "#fe471f", "#5f8dff", "#fffff8", "#fe471f"];

export const Patrouille = () => (
  <svg viewBox="0 0 1500 140">
    {AVIONS.map(([x, y], i) => (
      <path
        key={i}
        fill={FUMEES[i]}
        opacity=".92"
        d={`M${120 + x} ${70 + y * 1.35} ${1440 + x} ${70 + y - 6}V${70 + y + 6}z`}
      />
    ))}
    {AVIONS.map(([x, y], i) => (
      <path
        key={i}
        fill="#fffff8"
        stroke="#25358a"
        strokeWidth="10"
        paintOrder="stroke"
        transform={`translate(${1462 + x} ${70 + y}) rotate(45) scale(.2) translate(-108 -78)`}
        d={TRACE_FLECHE}
      />
    ))}
  </svg>
);

/** Les bulles du téléphérique de Grenoble. */
export const Bulles = () => (
  <svg viewBox="0 0 420 260">
    <path d="M0 252 420 20" stroke="#0b1029" strokeWidth="2.4" fill="none" />
    <g className={styles.cabines}>
      {[150, 190, 230, 270].map((x) => {
        const y = 252 - x * 0.552;
        return (
          <g key={x}>
            <path d={`M${x} ${y}v12`} stroke="#0b1029" strokeWidth="2" />
            <circle cx={x} cy={y + 25} r="14" fill="#9bd0f8" />
            <path d={`M${x - 14} ${y + 25}a14 14 0 0 0 28 0z`} fill="#fe471f" />
          </g>
        );
      })}
    </g>
  </svg>
);
