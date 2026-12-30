import { Gens } from "@/components/sections/Gens";
import { Portrait } from "@/components/sections/Portrait";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageEquipe } from "@/content/pages/equipe";
import { filDAriane, filmEmmanuel, personnes } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisEquipe } from "@/lib/strapi/equipe";
import { lisReglages } from "@/lib/strapi/reglages";

const { nom, titre, intro, gerant, equipe, partenaires } = pageEquipe;

export const generateMetadata = () => metadonnees({ adresse: "/equipe", titre: nom, description: intro });

export default async function PageEquipe() {
  const [gens, { video }] = await Promise.all([lisEquipe(), lisReglages()]);
  const { texte, note, film, lien } = gerant;

  return (
    <Page
      donnees={[
        filDAriane({ texte: nom, href: "/equipe" }),
        personnes(equipe.titre, gens.agence, "worksFor"),
        personnes(partenaires.titre, gens.partenaires, "affiliation"),
        ...filmEmmanuel(video),
      ]}
    >
      <TitrePage titre={titre} intro={intro} />
      {gens.gerant && (
        <Portrait personne={gens.gerant} texte={texte} note={note} action={film} film={video} lien={lien} />
      )}
      <Gens titre={equipe.titre} gens={gens.agence.filter((membre) => membre !== gens.gerant)} colonnes="trois" />
      <Gens titre={partenaires.titre} gens={gens.partenaires} colle />
    </Page>
  );
}
