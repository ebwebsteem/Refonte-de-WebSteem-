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
import { liensAccueil } from "@/content/accueil";
import { rendezVous } from "@/content/navigation";
import { agence as donneesAgence, filmEmmanuel, siteWeb } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisAccueil } from "@/lib/strapi/accueil";
import { lisDerniersArticles } from "@/lib/strapi/articles";
import { lisAvis } from "@/lib/strapi/clients";
import { lisEquipe, membres } from "@/lib/strapi/equipe";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { lisPied } from "@/lib/strapi/pied";
import { lisProjets, resumeProjet } from "@/lib/strapi/projets";
import { lisReglages } from "@/lib/strapi/reglages";
import { lisServices } from "@/lib/strapi/services";
import type { Equipe, Membre, Service } from "@/types/contenus";

export async function generateMetadata() {
  const [{ titre, description }, { seo }] = await Promise.all([lisReglages(), lisAccueil()]);
  return metadonnees({ adresse: "/", titre, description, seo });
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
  const [accueil, reglages, pied, gens, services, projets, avis, articles, ouvert] = await Promise.all([
    lisAccueil(),
    lisReglages(),
    lisPied(),
    lisEquipe(),
    lisServices(),
    lisProjets(),
    lisAvis(),
    lisDerniersArticles(3),
    lisLiensOuverts(),
  ]);
  const { ouverture, equipe, capCroissance, blog, fin } = accueil;
  const { recit } = ouverture;
  const { video, telephone } = reglages;

  return (
    <Page donnees={[siteWeb, donneesAgence(reglages, pied), ...filmEmmanuel(video)]}>
      <Parcours>
        <Ouverture
          titre={ouverture.titre || reglages.titre}
          intro={ouverture.intro}
          action={ouvert(rendezVous)}
          lien={ouvert({ texte: ouverture.lien, href: "/portfolio" })}
          photo={ouverture.photo}
          ecrans={ouverture.ecrans}
          recit={{ ...recit, action: ouvert({ texte: recit.lien, href: "/services" }) }}
        />
        <BandeLogos logos={accueil.logos} />
        <ServicesEpingles
          titre={accueil.services.titre}
          services={services.map((service) => epingle(service, gens))}
        />
        <ChoixProjets
          titre={accueil.projets.titre}
          choix={accueil.projets.choix.map(resumeProjet)}
          action={ouvert(liensAccueil.projets(projets.length))}
        />
        <ApercuEquipe
          titre={equipe.titre}
          groupes={[
            { nom: equipe.agence, gens: gens.agence, colonnes: "trois" },
            { nom: equipe.partenaires, gens: gens.partenaires, colonnes: "huit" },
          ]}
          lien={ouvert({ texte: equipe.lien, href: "/equipe" })}
        />
        <Paroles
          titre={accueil.avis.titre}
          photo={accueil.avis.photo}
          avis={avis.slice(0, 4)}
          lien={ouvert(liensAccueil.avis(avis.length))}
        />
        {capCroissance && (
          <Appel ton="bleu" titre={capCroissance.titre} texte={capCroissance.texte}>
            {capCroissance.offre.site && <LienExterne bouton {...capCroissance.offre.site} />}
            {capCroissance.lien && <Lien href={`/offres/${capCroissance.offre.id}`}>{capCroissance.lien}</Lien>}
          </Appel>
        )}
        <DerniersArticles
          titre={blog.titre}
          articles={articles}
          lien={ouvert({ texte: blog.lien, href: "/blog" })}
        />
        <OnEnParle titre={fin.titre} texte={fin.texte} action={ouvert(rendezVous)} telephone={telephone} />
      </Parcours>
      {video && <Vignette film={video} />}
    </Page>
  );
}
