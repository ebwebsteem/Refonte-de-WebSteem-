import Image from "next/image";
import { tailles } from "@/lib/tailles";
import type { LogoClient } from "@/types/contenus";
import { Section } from "../ui/Section";
import styles from "./MurLogos.module.css";

/** Tous les logos de clients, sur plusieurs lignes. */
export function MurLogos({ logos }: { logos: LogoClient[] }) {
  if (logos.length === 0) return null;
  return (
    <Section ton="brume">
      <div className={styles.logos}>
        {logos.map(({ id, nom, image }) => (
          <div key={id} className={styles.logo}>
            <Image src={image.src} alt={nom} fill sizes={tailles(200)} />
          </div>
        ))}
      </div>
    </Section>
  );
}
