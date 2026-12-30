import Image from "next/image";
import Link from "next/link";
import type { Avis } from "@/content/avis";
import styles from "./Temoignage.module.css";

/** En français, une espace insécable précède « : ; ! ? » : le signe ne passe jamais seul à la ligne. */
function insecables(texte: string): string {
  return texte.replace(/ ([:;!?»])/g, "\u00a0$1");
}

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
        <span className={styles.logo}>
          <Image src={avis.logo} alt="" width={92} height={64} />
        </span>
        <span>
          <b>{avis.nom}</b>
          {avis.role}
          {avis.projet && !sansLien && <Link href={`/portfolio/${avis.projet}`}>Voir le projet</Link>}
        </span>
      </figcaption>
    </figure>
  );
}
