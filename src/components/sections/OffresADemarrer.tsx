import Link from "next/link";
import type { Point } from "@/content/types";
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
  /** Deux offres en grand, puis les autres en liste */
  enAvant: Offre[];
  autres: Offre[];
};

/** Les offres de l'agence. */
export function OffresADemarrer({ titre, action, enAvant, autres }: Props) {
  return (
    <Section>
      <h2 className={texteCommun.titreListe}>{titre}</h2>
      <div className={styles.offres}>
        {enAvant.map((offre, rang) => (
          <Link key={offre.href} className={`${styles.offre} ${rang === 0 ? tons.bleu : tons.brume}`} href={offre.href}>
            <h3>{offre.titre}</h3>
            <p>{offre.texte}</p>
            <TexteLien>{action}</TexteLien>
          </Link>
        ))}
      </div>
      <div className={styles.autres}>
        <LignesLiens liens={autres} />
      </div>
    </Section>
  );
}
