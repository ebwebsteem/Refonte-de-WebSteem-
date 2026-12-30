import Image from "next/image";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { colonnesPied, liensLegaux } from "@/content/navigation";
import { logosPartenaires } from "@/content/partenaires";
import { site } from "@/content/site";
import { Decor } from "../fetes/Decor";
import { CadrePied } from "./CadrePied";
import { Logo } from "./Logo";
import styles from "./PiedDePage.module.css";

/** Année en cours, revue chaque jour : le copyright change tout seul le 1er janvier. */
async function anneeEnCours(): Promise<string> {
  "use cache";
  cacheLife("days");
  return new Intl.DateTimeFormat("fr-FR", { year: "numeric", timeZone: "Europe/Paris" }).format(new Date());
}

export async function PiedDePage() {
  const annee = await anneeEnCours();

  return (
    <CadrePied className={styles.pied} classeAccueil={styles.court}>
      <Decor place="pied" />
      <div className={styles.appel}>
        <p>
          Une question ?<br />
          Appelez-nous.
        </p>
        <div>
          <p>
            <a href={site.telephone.href}>{site.telephone.texte}</a>
          </p>
          <a className={styles.mail} href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>

      <div className={styles.colonnes}>
        <div>
          <span className={styles.logo}>
            <Logo />
          </span>
          Bureaux à Grenoble (Isère)
          <br />
          et à Saint-Cyr-sur-Mer (Var)
        </div>
        {colonnesPied.map(({ titre, liens }) => (
          <div key={titre}>
            <h2>{titre}</h2>
            {liens.map(({ texte, href }) => (
              <Link key={href} href={href}>
                {texte}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.partenaires}>
        <ul>
          {logosPartenaires.map(({ nom, image, largeur, hauteur }) => (
            <li key={image}>
              <Image src={image} alt={nom} width={largeur} height={hauteur} unoptimized />
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.legal}>
        <span>
          © {site.depuis}-{annee} {site.nom}
        </span>
        {liensLegaux.map(({ texte, href }) => (
          <Link key={href} href={href}>
            {texte}
          </Link>
        ))}
      </div>
    </CadrePied>
  );
}
