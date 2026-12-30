import Image from "next/image";
import { cacheLife } from "next/cache";
import { colonnesPied, liensLegaux } from "@/content/navigation";
import { groupesPartenaires } from "@/content/partenaires";
import { pied } from "@/content/pied";
import { reseauxSociaux, site } from "@/content/site";
import type { LienTexte } from "@/content/types";
import { Decor } from "../fetes/Decor";
import { BoutonExterne } from "../ui/Bouton";
import { CadrePied } from "./CadrePied";
import { HautDePage } from "./HautDePage";
import { IconeReseau } from "./IconeReseau";
import { LienPied } from "./LienPied";
import { Logo } from "./Logo";
import styles from "./PiedDePage.module.css";

/** Année en cours, revue chaque jour : le copyright change tout seul le 1er janvier. */
async function anneeEnCours(): Promise<string> {
  "use cache";
  cacheLife("days");
  return new Intl.DateTimeFormat("fr-FR", { year: "numeric", timeZone: "Europe/Paris" }).format(new Date());
}

/** Pied de page, le même partout : contact, liens, partenaires et ligne légale. */
export async function PiedDePage() {
  const annee = await anneeEnCours();

  return (
    <CadrePied className={styles.pied}>
      <Decor place="pied" />

      <div className={styles.tete}>
        <div>
          <span className={styles.logo}>
            <Logo />
          </span>
          <p>{pied.presentation}</p>
        </div>
        <div className={styles.question}>
          <p>{pied.question}</p>
          <LienPied bouton {...pied.contact} />
          <BoutonExterne contour href={site.telephone.href}>
            {site.telephone.texte}
          </BoutonExterne>
        </div>
      </div>

      <div className={styles.colonnes}>
        {colonnesPied.map(({ titre, liens }) => (
          <div key={titre}>
            <h2>{titre}</h2>
            <Liens liens={liens} />
          </div>
        ))}
        <div>
          <h2>{pied.coordonnees.titre}</h2>
          <ul>
            <li>
              <a className={styles.telephone} href={site.telephone.href}>
                {site.telephone.international}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
          <p>{pied.coordonnees.bureaux}</p>
        </div>
        <div>
          <h2>{pied.reseaux}</h2>
          <ul className={styles.reseaux}>
            {reseauxSociaux.map(({ id, nom, href }) => (
              <li key={id}>
                <a href={href} target="_blank" rel="noopener" aria-label={`${nom} (nouvel onglet)`}>
                  <IconeReseau id={id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.partenaires}>
        {groupesPartenaires.map(({ titre, logos, note }) => (
          <div key={titre}>
            <h2>{titre}</h2>
            <ul>
              {logos.map(({ nom, href, image, largeur, hauteur, affichage }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener">
                    <Image
                      src={image}
                      alt={`${nom} (nouvel onglet)`}
                      width={largeur}
                      height={hauteur}
                      style={{ "--h": `${affichage}px` } as React.CSSProperties}
                      unoptimized
                    />
                  </a>
                </li>
              ))}
              {note && (
                <li className={styles.note}>
                  <b>{note.titre}</b>
                  {note.texte}
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.legal}>
        <span>
          © {site.depuis}-{annee} {site.nom}
        </span>
        <Liens liens={liensLegaux} />
        <HautDePage>{pied.haut}</HautDePage>
      </div>
    </CadrePied>
  );
}

function Liens({ liens }: { liens: LienTexte[] }) {
  return (
    <ul>
      {liens.map((lien) => (
        <li key={lien.href}>
          <LienPied {...lien} />
        </li>
      ))}
    </ul>
  );
}
