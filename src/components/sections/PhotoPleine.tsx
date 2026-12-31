import type { ResumeProjet } from "@/types/contenus";
import { PhotoProjet } from "../ui/PhotoProjet";
import styles from "./PhotoPleine.module.css";

/** Photo du projet d'un bord à l'autre de l'écran, sous l'en-tête. Sans photo, la page commence au titre. */
export function PhotoPleine({ projet }: { projet: ResumeProjet }) {
  if (!projet.image) return null;
  return (
    <section>
      <PhotoProjet className={styles.photo} projet={projet} sizes="100vw" prioritaire />
    </section>
  );
}
