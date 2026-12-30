import Image from "next/image";
import type { LogoClient } from "@/content/clients";
import { Decor } from "../fetes/Decor";
import styles from "./BandeLogos.module.css";

/** Logos de clients, sur une ligne. */
export function BandeLogos({ logos }: { logos: LogoClient[] }) {
  return (
    <section className={styles.bande}>
      <div className={styles.logos}>
        {logos.map(({ id, nom, image }) => (
          <div key={id} className={styles.logo}>
            <Image src={image} alt={nom} fill sizes="200px" />
          </div>
        ))}
        <Decor place="oeuf" rang={0} />
      </div>
    </section>
  );
}
