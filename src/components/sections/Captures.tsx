import { visuelLocal } from "@/lib/visuels";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import styles from "./Captures.module.css";

/** Trois écrans du site : le premier en grand, les deux autres dessous. */
export function Captures({ captures }: { captures: { src: string; alt: string }[] }) {
  return (
    <Section ton="brume">
      <div className={styles.captures}>
        {captures.map(({ src, alt }, rang) => (
          <Photo
            key={src}
            image={visuelLocal(src, alt)}
            ratio={1.85}
            sizes={rang === 0 ? "90vw" : "45vw"}
          />
        ))}
      </div>
    </Section>
  );
}
