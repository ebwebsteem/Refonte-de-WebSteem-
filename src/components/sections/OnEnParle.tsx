import type { LienTexte, Reglages } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import { BoutonLien } from "../ui/Bouton";
import relief from "../ui/relief.module.css";
import texteCommun from "../ui/texte.module.css";
import tons from "../ui/tons.module.css";
import styles from "./OnEnParle.module.css";

type Props = {
  titre: string;
  texte: string;
  action: LienTexte | null;
  telephone: Reglages["telephone"];
};

/**
 * Dernière section de l'accueil, plein écran. Elle n'a pas de fond à elle : le
 * Parcours fait passer toute la page au bleu et le texte blanc apparaît avec lui.
 */
export function OnEnParle({ titre, texte, action, telephone }: Props) {
  return (
    <section className={`${styles.final} ${tons.surBleu} ${relief.relief}`} data-final="">
      <Decor place="fin" />
      <div className={styles.contenu}>
        <div>
          {titre && <h2>{titre}</h2>}
          {texte && <p>{texte}</p>}
          <div className={texteCommun.gestes}>
            {action && <BoutonLien href={action.href}>{action.texte}</BoutonLien>}
            {telephone && (
              <a className={styles.telephone} href={telephone.href}>
                {telephone.texte}
              </a>
            )}
          </div>
        </div>
        <i className={styles.halte} data-halte={225} aria-hidden="true" />
      </div>
    </section>
  );
}
