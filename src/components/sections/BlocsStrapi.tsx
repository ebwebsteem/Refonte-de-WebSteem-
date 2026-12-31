"use client";

import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import Image from "next/image";
import { tailles } from "@/lib/tailles";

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
        heading: ({ children, level, ...reste }) =>
          level <= 2 ? (
            <h2 id={(reste as { id?: string }).id} tabIndex={-1}>
              {children}
            </h2>
          ) : (
            <h3>{children}</h3>
          ),
        image: ({ image }) => (
          <figure>
            <Image
              src={image.url}
              alt={image.alternativeText ?? ""}
              width={image.width}
              height={image.height}
              sizes={tailles(760, "(max-width: 1100px) 65vw")}
            />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ),
      }}
    />
  );
}
