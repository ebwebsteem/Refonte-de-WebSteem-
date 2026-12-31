"use client";

import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import Image from "next/image";
import Link from "next/link";
import { tailles } from "@/lib/tailles";
import styles from "./BlocsStrapi.module.css";

/** Au-delà, l'image est une bande (une ligne de tableau) : réduite, elle serait illisible. */
const BANDE = 5;

/**
 * Texte d'un article saisi dans Strapi. Composant client, car BlocksRenderer
 * reçoit des fonctions ; le HTML est quand même produit par le serveur.
 */
export function BlocsStrapi({ blocs }: { blocs: BlocksContent }) {
  return (
    <BlocksRenderer
      content={blocs}
      blocks={{
        // La page a déjà son h1 : les titres du texte commencent à h2
        heading: ({ children, level, ...reste }) => {
          const Titre = level <= 2 ? "h2" : level === 3 ? "h3" : "h4";
          // Les titres du sommaire ont une ancre
          const { id } = reste as { id?: string };
          return (
            <Titre id={id} tabIndex={id ? -1 : undefined}>
              {children}
            </Titre>
          );
        },
        link: ({ children, url }) => (url.startsWith("/") ? <Link href={url}>{children}</Link> : <a href={url}>{children}</a>),
        // Un cadre qui défile se prend aussi au clavier
        code: ({ plainText }) => (
          <pre className={styles.code} tabIndex={0}>
            <code>{plainText}</code>
          </pre>
        ),
        image: ({ image }) => {
          const bande = image.width / image.height > BANDE;
          return (
            <figure className={bande ? styles.bande : undefined} tabIndex={bande ? 0 : undefined}>
              <Image
                src={image.url}
                alt={image.alternativeText ?? ""}
                width={image.width}
                height={image.height}
                sizes={bande ? `${image.width}px` : tailles(760, "(max-width: 900px) 90vw, (max-width: 1100px) 65vw")}
              />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          );
        },
      }}
    />
  );
}
