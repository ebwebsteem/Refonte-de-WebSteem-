import type { Projet } from "@/content/projets";
import { Photo } from "../ui/Photo";
import styles from "./PhotoPleine.module.css";

/** Photo du projet d'un bord à l'autre de l'écran, sous l'en-tête. */
export function PhotoPleine({ projet }: { projet: Projet }) {
  return (
    <section>
      <Photo
        className={styles.photo}
        src={projet.image}
        alt={projet.nom}
        fondu={projet.fondu}
        sizes="100vw"
        prioritaire
      />
    </section>
  );
}
