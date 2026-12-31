import type { LienTexte, Question } from "@/types/contenus";
import { Colonnes } from "../ui/Colonnes";
import { Lien } from "../ui/Lien";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./QuestionsFrequentes.module.css";

type Props = {
  /** Que faire si la réponse n'y est pas */
  aide: { texte: string; lien: LienTexte | null };
  questions: Question[];
};

/** Questions à déplier ; la première est ouverte. */
export function QuestionsFrequentes({ aide, questions }: Props) {
  return (
    <Section colle>
      <Colonnes>
        <div className={styles.aide}>
          {aide.texte && <p className={texteCommun.intro}>{aide.texte}</p>}
          {aide.lien && <Lien href={aide.lien.href}>{aide.lien.texte}</Lien>}
        </div>
        <div>
          {questions.map(({ id, question, reponse }, rang) => (
            <details key={id} className={styles.question} open={rang === 0}>
              <summary>{question}</summary>
              <p>{reponse}</p>
            </details>
          ))}
        </div>
      </Colonnes>
    </Section>
  );
}
