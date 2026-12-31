import { tailles } from "@/lib/tailles";
import type { Visuel } from "@/types/contenus";
import { Colonnes } from "../ui/Colonnes";
import { GrandeListe } from "../ui/GrandeListe";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import texteCommun from "../ui/texte.module.css";
import styles from "./FamilleServices.module.css";

type Props = {
  titre: string;
  texte: string;
  services: React.ComponentProps<typeof GrandeListe>["lignes"];
  image: Visuel | null;
  /** Fond gris et photo à gauche ; sinon fond clair et photo à droite */
  photoAGauche: boolean;
};

/** Une famille de services : sa photo, une phrase et la liste des services. */
export function FamilleServices({ titre, texte, services, image, photoAGauche }: Props) {
  if (!texte && !image && services.length === 0) return null;
  const photo = image && <Photo image={image} ratio={1.35} sizes={tailles(600, "(max-width: 900px) 90vw")} />;
  return (
    <Section ton={photoAGauche ? "brume" : undefined}>
      <Colonnes parts="moitie">
        {photoAGauche && photo}
        <div>
          {titre && <h2>{titre}</h2>}
          {texte && <p className={`${texteCommun.intro} ${styles.texte}`}>{texte}</p>}
          {services.length > 0 && <GrandeListe lignes={services} />}
        </div>
        {!photoAGauche && photo}
      </Colonnes>
    </Section>
  );
}
