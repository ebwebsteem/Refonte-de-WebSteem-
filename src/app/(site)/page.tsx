import { Parcours } from "@/components/animations/Parcours";
import { ApercuEquipe } from "@/components/sections/ApercuEquipe";
import { Appel } from "@/components/sections/Appel";
import { BandeLogos } from "@/components/sections/BandeLogos";
import { ChoixProjets } from "@/components/sections/ChoixProjets";
import { DerniersArticles } from "@/components/sections/DerniersArticles";
import { OnEnParle } from "@/components/sections/OnEnParle";
import { Ouverture } from "@/components/sections/Ouverture";
import { Paroles } from "@/components/sections/Paroles";
import { ServicesEpingles, type ServiceEpingle } from "@/components/sections/ServicesEpingles";
import { Page } from "@/components/structure/Page";
import { Lien } from "@/components/ui/Lien";
import { LienExterne } from "@/components/ui/LienExterne";
import { Vignette } from "@/components/video/Vignette";
import { accueil, paroles } from "@/content/accueil";
import { equipe, membres, partenaires } from "@/content/equipe";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { video } from "@/content/video";
import { agence as donneesAgence, filmEmmanuel, siteWeb } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisDerniersArticles } from "@/lib/strapi/articles";

export const generateMetadata = () =>
  metadonnees({ adresse: "/", titre: site.titre, description: site.description });

/** Les noms à la suite. Au-delà de cinq personnes, les quatre premiers puis « et 3 autres ». */
function noms(ids: string[]): string {
  const tous = membres(ids).map(({ nom }) => nom);
  if (tous.length <= 5) return tous.join(", ");
  return `${tous.slice(0, 4).join(", ")} et ${tous.length - 4} autres`;
}

/** Seuls les champs affichés partent vers le navigateur. */
const servicesEpingles: ServiceEpingle[] = services.map((s) => ({
  id: s.id,
  nomCourt: s.nomCourt,
  titre: s.titre,
  intro: s.intro,
  points: s.points,
  avec: noms(s.equipe),
}));

export default async function PageAccueil() {
  const articles = await lisDerniersArticles(3);
  const { agence, partenaires: autour, ...apercu } = accueil.equipe;
  const { site: siteOffre, lien, ...capCroissance } = accueil.capCroissance;

  return (
    <Page donnees={[siteWeb, donneesAgence(), filmEmmanuel()]}>
      <Parcours>
        <Ouverture {...accueil.ouverture} />
        <BandeLogos logos={accueil.logos} />
        <ServicesEpingles {...accueil.services} services={servicesEpingles} />
        <ChoixProjets {...accueil.projets} />
        <ApercuEquipe
          {...apercu}
          groupes={[
            { nom: agence, gens: equipe, colonnes: "trois" },
            { nom: autour, gens: partenaires, colonnes: "huit" },
          ]}
        />
        <Paroles {...paroles} />
        <Appel ton="bleu" {...capCroissance}>
          <LienExterne bouton {...siteOffre} />
          <Lien href={lien.href}>{lien.texte}</Lien>
        </Appel>
        <DerniersArticles {...accueil.blog} articles={articles} />
        <OnEnParle {...accueil.final} />
      </Parcours>
      <Vignette titre={video.titre} {...video.vignette} />
    </Page>
  );
}
