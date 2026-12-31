import { Gens } from "@/components/sections/Gens";
import { Portrait } from "@/components/sections/Portrait";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { rendezVous } from "@/content/navigation";
import { filDAriane, filmEmmanuel, personnes } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisEquipe, lisPageEquipe } from "@/lib/strapi/equipe";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";

export async function generateMetadata() {
  const page = await lisPageEquipe();
  if (!page) return metadonneesIntrouvable;
  return metadonnees({ adresse: "/equipe", titre: page.nom, description: page.intro, seo: page.seo });
}

export default async function PageEquipe() {
  const [page, { agence, partenaires, gerant }, { video }, ouvert] = await Promise.all([
    lisPageEquipe(),
    lisEquipe(),
    lisReglages(),
    lisLiensOuverts(),
  ]);
  if (!page) return introuvable("/equipe");

  return (
    <Page
      donnees={[
        filDAriane({ texte: page.nom, href: "/equipe" }),
        personnes(page.titreEquipe, agence, "worksFor"),
        personnes(page.titrePartenaires, partenaires, "affiliation"),
        ...filmEmmanuel(video),
      ]}
    >
      <TitrePage titre={page.titre} intro={page.intro} />
      {gerant && (
        <Portrait
          personne={gerant}
          texte={page.gerant.texte}
          note={page.gerant.note}
          action={page.gerant.video}
          film={video}
          lien={ouvert({ texte: page.gerant.bouton, href: rendezVous.href })}
        />
      )}
      <Gens titre={page.titreEquipe} gens={agence.filter((membre) => membre !== gerant)} colonnes="trois" profils />
      <Gens titre={page.titrePartenaires} gens={partenaires} colle profils />
    </Page>
  );
}
