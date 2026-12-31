import type { Visuel } from "@/types/contenus";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import styles from "./Captures.module.css";

/** Des écrans du site : le premier en grand, les autres dessous. */
export function Captures({ captures }: { captures: Visuel[] }) {
  return (
    <Section ton="brume">
      <div className={styles.captures}>
        {captures.map((image, rang) => (
          <Photo key={image.src} image={image} ratio={1.85} sizes={rang === 0 ? "90vw" : "45vw"} />
        ))}
      </div>
    </Section>
  );
}
