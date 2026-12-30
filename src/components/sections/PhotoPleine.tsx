import type { Projet } from "@/content/projets";
import { PhotoProjet } from "../ui/PhotoProjet";
import styles from "./PhotoPleine.module.css";

/** Photo du projet d'un bord à l'autre de l'écran, sous l'en-tête. */
export function PhotoPleine({ projet }: { projet: Projet }) {
  return (
    <section>
      <PhotoProjet className={styles.photo} projet={projet} alt={projet.nom} sizes="100vw" prioritaire />
    </section>
  );
}
