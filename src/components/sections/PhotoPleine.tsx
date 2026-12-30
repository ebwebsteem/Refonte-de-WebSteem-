import type { ResumeProjet } from "@/types/contenus";
import { PhotoProjet } from "../ui/PhotoProjet";
import styles from "./PhotoPleine.module.css";

/** Photo du projet d'un bord à l'autre de l'écran, sous l'en-tête. */
export function PhotoPleine({ projet }: { projet: ResumeProjet }) {
  return (
    <section>
      <PhotoProjet className={styles.photo} projet={projet} sizes="100vw" prioritaire />
    </section>
  );
}
