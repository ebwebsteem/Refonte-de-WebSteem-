import { aReprendre, type PageLegale } from "@/content/pages/legales";
import { ancres } from "@/lib/ancres";
import { Page } from "../structure/Page";
import { Sommaire } from "../ui/Sommaire";
import texteCommun from "../ui/texte.module.css";
import { TexteLong } from "./TexteLong";
import { TitrePage } from "./TitrePage";

/** Page légale entière : son titre, son sommaire et ses parties. */
export function TexteLegal({ page: { nom, parties } }: { page: PageLegale }) {
  const sommaire = ancres(parties.map(({ titre }) => titre));
  return (
    <Page>
      <TitrePage titre={nom} />
      <TexteLong nomSommaire="Sommaire" sommaire={<Sommaire parties={sommaire} />}>
        {parties.map(({ titre, texte }, rang) => [
          <h2 key={sommaire[rang].id} id={sommaire[rang].id} tabIndex={-1}>
            {titre}
          </h2>,
          <p key={`${sommaire[rang].id}-texte`} className={texte ? undefined : texteCommun.aFournir}>
            {texte ?? aReprendre}
          </p>,
        ])}
      </TexteLong>
    </Page>
  );
}
