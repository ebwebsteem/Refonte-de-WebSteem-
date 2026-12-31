import { ViewTransition } from "react";
import type { Projet } from "@/content/projets";
import { Photo } from "./Photo";

/** À donner aux liens dont la photo doit s'agrandir jusqu'en haut de la page du projet. */
export const VERS_PROJET = ["projet"];

type Props = Omit<React.ComponentProps<typeof Photo>, "src" | "fondu"> & { projet: Projet };

/**
 * Photo d'un projet. Quand on clique sur sa carte, la même photo grandit et
 * rejoint le haut de la page (animation « .photo » dans globals.css).
 */
export function PhotoProjet({ projet, ...props }: Props) {
  return (
    <ViewTransition name={`photo-${projet.id}`} share={{ projet: "photo", default: "none" }} default="none">
      <Photo {...props} src={projet.image} fondu={projet.fondu} />
    </ViewTransition>
  );
}
