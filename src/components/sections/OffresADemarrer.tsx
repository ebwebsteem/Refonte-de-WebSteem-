import Link from "next/link";
import type { Point } from "@/types/contenus";
import { TexteLien } from "../ui/Lien";
import { LignesLiens } from "../ui/Lignes";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import tons from "../ui/tons.module.css";
import styles from "./OffresADemarrer.module.css";

type Offre = Point & { href: string };

type Props = {
  titre: string;
  action: string;
  offres: Offre[];
};

/** Les offres de l'agence : les deux premières en grand, puis les autres en liste. */
export function OffresADemarrer({ titre, action, offres }: Props) {
  if (offres.length === 0) return null;
  const autres = offres.slice(2);
  return (
    <Section>
      {titre && <h2 className={texteCommun.titreListe}>{titre}</h2>}
      <div className={styles.offres}>
        {offres.slice(0, 2).map((offre, rang) => (
          <Link key={offre.href} className={`${styles.offre} ${rang === 0 ? tons.bleu : tons.brume}`} href={offre.href}>
            <h3>{offre.titre}</h3>
            {offre.texte && <p>{offre.texte}</p>}
            <TexteLien>{action}</TexteLien>
          </Link>
        ))}
      </div>
      {autres.length > 0 && (
        <div className={styles.autres}>
          <LignesLiens liens={autres} />
        </div>
      )}
    </Section>
  );
}
