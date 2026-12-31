import Image from "next/image";
import { cacheLife } from "next/cache";
import { liensLegaux, navigationPied } from "@/content/navigation";
import { pied as textes } from "@/content/pied";
import { site } from "@/content/site";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { lisPied } from "@/lib/strapi/pied";
import { lisReglages } from "@/lib/strapi/reglages";
import type { GroupePartenaires, LienTexte } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import { BoutonExterne } from "../ui/Bouton";
import { CadrePied } from "./CadrePied";
import { HautDePage } from "./HautDePage";
import { IconeReseau } from "./IconeReseau";
import { LienPied } from "./LienPied";
import { Logo } from "./Logo";
import styles from "./PiedDePage.module.css";

/**
 * Année en cours, revue chaque jour : le copyright change tout seul le 1er janvier.
 * Sans « expire » : sinon, toutes les pages expireraient avec elle.
 */
async function anneeEnCours(): Promise<string> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 86400 });
  return new Intl.DateTimeFormat("fr-FR", { year: "numeric", timeZone: "Europe/Paris" }).format(new Date());
}

/** Pied de page, le même partout : contact, liens, partenaires et ligne légale. */
export async function PiedDePage() {
  const [annee, pied, reglages, ouvert] = await Promise.all([
    anneeEnCours(),
    lisPied(),
    lisReglages(),
    lisLiensOuverts(),
  ]);
  const contact = ouvert({ texte: pied.contact, href: textes.contact.href });
  const { telephone, email, reseaux, depuis } = reglages;
  const { coordonnees } = pied;
  const groupes = pied.partenaires.filter(({ logos, note }) => logos.length > 0 || note);

  return (
    <CadrePied className={styles.pied}>
      <Decor place="pied" />

      <div className={styles.tete}>
        <div>
          <span className={styles.logo}>
            <Logo />
          </span>
          {pied.presentation && <p>{pied.presentation}</p>}
        </div>
        <div className={styles.question}>
          {pied.question && <p>{pied.question}</p>}
          {contact && <LienPied bouton {...contact} />}
          {telephone && (
            <BoutonExterne contour href={telephone.href}>
              {telephone.texte}
            </BoutonExterne>
          )}
        </div>
      </div>

      <div className={styles.colonnes}>
        <div className={styles.navigation}>
          <h2>{navigationPied.titre}</h2>
          <Liens liens={navigationPied.liens.filter(ouvert)} />
        </div>
        {(telephone || email || coordonnees.bureaux) && (
          <div>
            {coordonnees.titre && <h2>{coordonnees.titre}</h2>}
            <ul>
              {telephone && (
                <li>
                  <a className={styles.telephone} href={telephone.href}>
                    {telephone.international}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
            {coordonnees.bureaux && <p>{coordonnees.bureaux}</p>}
          </div>
        )}
        {reseaux.length > 0 && (
          <div>
            {pied.reseaux && <h2>{pied.reseaux}</h2>}
            <ul className={styles.reseaux}>
              {reseaux.map(({ id, nom, href }) => (
                <li key={id}>
                  <a href={href} target="_blank" rel="noopener" aria-label={`${nom} (nouvel onglet)`}>
                    <IconeReseau id={id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {groupes.length > 0 && (
        <div className={styles.partenaires}>
          {groupes.map((groupe, rang) => (
            <Groupe key={rang} {...groupe} />
          ))}
        </div>
      )}

      <div className={styles.legal}>
        <span>
          © {depuis && `${depuis}-`}
          {annee} {site.nom}
        </span>
        <Liens liens={liensLegaux.filter(ouvert)} />
        <HautDePage>{textes.haut}</HautDePage>
      </div>
    </CadrePied>
  );
}

/** Des logos de partenaires sous un titre, avec une note à droite pour certains. */
function Groupe({ titre, logos, note }: GroupePartenaires) {
  return (
    <div>
      {titre && <h2>{titre}</h2>}
      <ul>
        {logos.map(({ nom, href, image, affichage }) => {
          const logo = (
            <Image
              src={image.src}
              alt={href ? `${nom} (nouvel onglet)` : nom}
              width={image.largeur}
              height={image.hauteur}
              style={{ "--h": `${affichage / 16}rem` } as React.CSSProperties}
            />
          );
          return (
            <li key={image.src}>
              {href ? (
                <a href={href} target="_blank" rel="noopener">
                  {logo}
                </a>
              ) : (
                logo
              )}
            </li>
          );
        })}
        {note && (
          <li className={styles.note}>
            {note.titre && <b>{note.titre}</b>}
            {note.texte}
          </li>
        )}
      </ul>
    </div>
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
