import type { LienTexte } from "@/content/types";
import { BoutonExterne } from "./Bouton";
import styles from "./Lien.module.css";

type Props = LienTexte & {
  /** En forme de bouton orange */
  bouton?: boolean;
};

/** Lien vers un autre site, dans un nouvel onglet : les lecteurs d'écran l'annoncent. */
export function LienExterne({ texte, href, bouton }: Props) {
  const attributs = { href, target: "_blank", rel: "noopener", "aria-label": `${texte} (nouvel onglet)` };
  return bouton ? (
    <BoutonExterne {...attributs}>{texte}</BoutonExterne>
  ) : (
    <a className={styles.lien} {...attributs}>
      {texte}
    </a>
  );
}
