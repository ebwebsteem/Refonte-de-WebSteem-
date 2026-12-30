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
import { agence as donneesAgence, filmEmmanuel, siteWeb } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisDerniersArticles } from "@/lib/strapi/articles";
import { lisAvis, lisLogos } from "@/lib/strapi/clients";
import { lisEquipe, membres } from "@/lib/strapi/equipe";
import { lisPied } from "@/lib/strapi/pied";
import { projetsParId } from "@/lib/strapi/projets";
import { lisReglages } from "@/lib/strapi/reglages";
import { lisServices } from "@/lib/strapi/services";
import { visuelLocal } from "@/lib/visuels";
import type { Equipe, Membre, Service } from "@/types/contenus";

export async function generateMetadata() {
  const { titre, description } = await lisReglages();
  return metadonnees({ adresse: "/", titre, description });
}

/** Les noms à la suite. Au-delà de cinq personnes, les quatre premiers puis « et 3 autres ». */
function noms(gens: Membre[]): string {
  const tous = gens.map(({ nom }) => nom);
  if (tous.length <= 5) return tous.join(", ");
  return `${tous.slice(0, 4).join(", ")} et ${tous.length - 4} autres`;
}

/** Seuls les champs affichés partent vers le navigateur. */
function epingle({ id, nomCourt, titre, intro, points, equipe }: Service, tous: Equipe): ServiceEpingle {
  return { id, nomCourt, titre, intro, points, avec: noms(membres(tous, equipe)) };
}

export default async function PageAccueil() {
  const [reglages, pied, gens, services, logos, avis, choix, articles] = await Promise.all([
    lisReglages(),
    lisPied(),
    lisEquipe(),
    lisServices(),
    lisLogos(),
    lisAvis(),
    projetsParId(accueil.projets.choix.map(({ projet }) => projet.id)),
    lisDerniersArticles(3),
  ]);
  const { video } = reglages;
  const { agence, partenaires: autour, ...apercu } = accueil.equipe;
  const { site: siteOffre, lien, ...capCroissance } = accueil.capCroissance;

  return (
    <Page donnees={[siteWeb, donneesAgence(reglages, pied), ...filmEmmanuel(video)]}>
      <Parcours>
        <Ouverture {...accueil.ouverture} />
        <BandeLogos logos={logos.filter(({ nom }) => accueil.logos.some((logo) => logo.nom === nom))} />
        <ServicesEpingles {...accueil.services} services={services.map((service) => epingle(service, gens))} />
        <ChoixProjets {...accueil.projets} choix={choix} />
        <ApercuEquipe
          {...apercu}
          groupes={[
            { nom: agence, gens: gens.agence, colonnes: "trois" },
            { nom: autour, gens: gens.partenaires, colonnes: "huit" },
          ]}
        />
        <Paroles {...paroles} photo={visuelLocal(paroles.photo.src, paroles.photo.alt)} avis={avis.slice(0, 4)} />
        <Appel ton="bleu" {...capCroissance}>
          <LienExterne bouton {...siteOffre} />
          <Lien href={lien.href}>{lien.texte}</Lien>
        </Appel>
        <DerniersArticles {...accueil.blog} articles={articles} />
        <OnEnParle {...accueil.final} telephone={reglages.telephone} />
      </Parcours>
      {video && <Vignette film={video} />}
    </Page>
  );
}
