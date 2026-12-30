import type { Question } from "@/content/faq";
import type { LienTexte } from "@/content/types";
import { Colonnes } from "../ui/Colonnes";
import { Lien } from "../ui/Lien";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./QuestionsFrequentes.module.css";

type Props = { aide: { texte: string; lien: LienTexte }; questions: Question[] };

/** Questions à déplier ; la première est ouverte. */
export function QuestionsFrequentes({ aide, questions }: Props) {
  return (
    <Section colle>
      <Colonnes>
        <div className={styles.aide}>
          <p className={texteCommun.intro}>{aide.texte}</p>
          <Lien href={aide.lien.href}>{aide.lien.texte}</Lien>
        </div>
        <div>
          {questions.map(({ question, reponse }, rang) => (
            <details key={question} className={styles.question} open={rang === 0}>
              <summary>{question}</summary>
              <p>{reponse}</p>
            </details>
          ))}
        </div>
      </Colonnes>
    </Section>
  );
}
