import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";

type Props = { image: string | null; ratio: number };

/** Photo sur toute la largeur du contenu, juste sous le titre de la page. */
export function PhotoLarge({ image, ratio }: Props) {
  return (
    <Section colle>
      <Photo src={image} alt="" ratio={ratio} sizes="90vw" prioritaire />
    </Section>
  );
}
