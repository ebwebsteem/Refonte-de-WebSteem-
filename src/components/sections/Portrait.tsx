import type { LienTexte, Membre, Video } from "@/types/contenus";
import { tailles } from "@/lib/tailles";
import { Colonnes } from "../ui/Colonnes";
import { Lien } from "../ui/Lien";
import lienCommun from "../ui/Lien.module.css";
import { LienLinkedin, MarqueLinkedin } from "../ui/LienLinkedin";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import { BoutonFilm } from "../video/BoutonFilm";
import styles from "./Portrait.module.css";

type Props = {
  personne: Membre;
  texte: string;
  note: string;
  /** Texte du bouton qui ouvre la vidéo ; sans lui ou sans vidéo, pas de bouton */
  action: string;
  film: Video | null;
  lien: LienTexte | null;
};

/** Présentation d'une personne, avec sa photo en grand. */
export function Portrait({ personne, texte, note, action, film, lien }: Props) {
  return (
    <Section ton="brume">
      <Colonnes>
        {personne.photo && (
          <LienLinkedin personne={personne}>
            <Photo image={personne.photo} ratio={1} sizes={tailles(460, "(max-width: 900px) 90vw")}>
              <MarqueLinkedin personne={personne} />
            </Photo>
          </LienLinkedin>
        )}
        <div>
          <h2>{personne.nom}</h2>
          {personne.role && <p className={styles.role}>{personne.role}</p>}
          {texte && <p className={`${texteCommun.intro} ${styles.texte}`}>{texte}</p>}
          {note && <p className={`${texteCommun.note} ${styles.note}`}>{note}</p>}
          <div className={styles.suite}>
            {film && action && (
              <BoutonFilm film={film} className={lienCommun.lien}>
                {action}
              </BoutonFilm>
            )}
            {lien && <Lien href={lien.href}>{lien.texte}</Lien>}
          </div>
        </div>
      </Colonnes>
    </Section>
  );
}
