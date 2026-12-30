import Image from "next/image";
import Link from "next/link";
import { tailles } from "@/lib/tailles";
import { insecables } from "@/lib/typographie";
import { texteAlternatif } from "@/lib/visuels";
import type { Avis } from "@/types/contenus";
import styles from "./Temoignage.module.css";

type Props = {
  avis: Avis;
  /** Sans le lien, sur la page du projet lui-même */
  sansLien?: boolean;
  className?: string;
};

/** Un avis client : le texte entier, puis la personne qui parle. */
export function Temoignage({ avis, sansLien, className }: Props) {
  return (
    <figure className={`${styles.avis} ${className ?? ""}`.trim()}>
      <blockquote>{`«\u00a0${insecables(avis.texte)}\u00a0»`}</blockquote>
      <figcaption>
        {avis.logo && (
          <span className={styles.logo}>
            <Image
              src={avis.logo.src}
              alt={texteAlternatif(avis.logo, avis.nom)}
              width={92}
              height={64}
              sizes={tailles(92)}
            />
          </span>
        )}
        <span>
          <b>{avis.nom}</b>
          {avis.role}
          {avis.projet && !sansLien && <Link href={`/portfolio/${avis.projet}`}>Voir le projet</Link>}
        </span>
      </figcaption>
    </figure>
  );
}
