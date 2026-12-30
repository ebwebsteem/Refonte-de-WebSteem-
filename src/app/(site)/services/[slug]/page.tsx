import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { Gens } from "@/components/sections/Gens";
import { ListePoints } from "@/components/sections/ListePoints";
import { PhotoLarge } from "@/components/sections/PhotoLarge";
import { ProjetsLies } from "@/components/sections/ProjetsLies";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageService } from "@/content/pages/service";
import { pageServices } from "@/content/pages/services";
import { services } from "@/content/services";
import { filDAriane, service as donneesService } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisEquipe } from "@/lib/strapi/equipe";
import { projetsParId } from "@/lib/strapi/projets";
import { visuelLocal } from "@/lib/visuels";

type Props = PageProps<"/services/[slug]">;

/** Pages entièrement construites à l'avance : une adresse inconnue répond une vraie 404. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = () => services.map(({ id }) => ({ slug: id }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return services.find((s) => s.id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await trouve(params);
  if (!service) return metadonneesIntrouvable;
  const { id, nom, intro } = service;
  return metadonnees({ adresse: `/services/${id}`, titre: nom, description: intro });
}

export default async function PageService({ params }: Props) {
  const service = (await trouve(params)) ?? notFound();
  const { points, equipe, projets, fin } = pageService(service);
  const gens = await lisEquipe();
  const noms = equipe.gens.map(({ nom }) => nom);
  const lies = await projetsParId(service.projets);
  const avecProjets = lies.length > 0;

  return (
    <Page
      donnees={[
        filDAriane(
          { texte: pageServices.nom, href: "/services" },
          { texte: service.nom, href: `/services/${service.id}` },
        ),
        donneesService(service),
      ]}
    >
      <TitrePage titre={service.titre} intro={service.intro} />
      <PhotoLarge image={visuelLocal(service.image)} ratio={2.2} />
      <ListePoints {...points} colle />
      <Gens titre={equipe.titre} gens={[...gens.agence, ...gens.partenaires].filter(({ nom }) => noms.includes(nom)).sort((a, b) => noms.indexOf(a.nom) - noms.indexOf(b.nom))} ton="brume" />
      {avecProjets && <ProjetsLies titre={projets.titre} projets={lies} />}
      <AppelRendezVous {...fin} filet={!avecProjets} />
    </Page>
  );
}
