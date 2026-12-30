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
            src={src}
            alt={alt}
            ratio={1.85}
            sizes={rang === 0 ? "(max-width: 1440px) 90vw, 1280px" : "(max-width: 1440px) 45vw, 630px"}
          />
        ))}
      </div>
    </Section>
  );
}
