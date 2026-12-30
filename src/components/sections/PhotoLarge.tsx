import type { Visuel } from "@/types/contenus";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";

type Props = { image: Visuel | null; ratio: number };

/** Photo sur toute la largeur du contenu, juste sous le titre de la page. */
export function PhotoLarge({ image, ratio }: Props) {
  if (!image) return null;
  return (
    <Section colle>
      <Photo image={image} ratio={ratio} sizes="90vw" prioritaire />
    </Section>
  );
}
