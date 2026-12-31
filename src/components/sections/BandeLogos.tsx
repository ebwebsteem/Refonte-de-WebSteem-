import Image from "next/image";
import { tailles } from "@/lib/tailles";
import type { LogoClient } from "@/types/contenus";
import { Decor } from "../fetes/Decor";
import styles from "./BandeLogos.module.css";

/** Logos de clients, sur une ligne. */
export function BandeLogos({ logos }: { logos: LogoClient[] }) {
  if (logos.length === 0) return null;
  return (
    <section className={styles.bande}>
      <div className={styles.logos}>
        {logos.map(({ id, nom, image }) => (
          <div key={id} className={styles.logo}>
            <Image src={image.src} alt={nom} fill sizes={tailles(200)} />
          </div>
        ))}
        <Decor place="oeuf" rang={0} />
      </div>
    </section>
  );
}
