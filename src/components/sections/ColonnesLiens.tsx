import type { LienTexte } from "@/content/types";
import { Lien } from "../ui/Lien";
import { Section } from "../ui/Section";
import styles from "./ColonnesLiens.module.css";

/** Des listes de liens côte à côte, chacune sous son titre. */
export function ColonnesLiens({ colonnes }: { colonnes: { titre: string; liens: LienTexte[] }[] }) {
  return (
    <Section colle>
      <div className={styles.colonnes}>
        {colonnes.map(({ titre, liens }) => (
          <div key={titre}>
            <h2>{titre}</h2>
            <ul>
              {liens.map(({ texte, href }) => (
                <li key={href}>
                  <Lien href={href}>{texte}</Lien>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
