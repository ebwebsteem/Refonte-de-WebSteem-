import type { Metadata } from "next";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { Gens } from "@/components/sections/Gens";
import { ListePoints } from "@/components/sections/ListePoints";
import { PhotoLarge } from "@/components/sections/PhotoLarge";
import { ProjetsLies } from "@/components/sections/ProjetsLies";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { tousLesServices } from "@/content/pages/service";
import { adressesConnues } from "@/lib/adresses";
import { filDAriane, service as donneesService } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisEquipe, membres } from "@/lib/strapi/equipe";
import { projetsParId } from "@/lib/strapi/projets";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";
import { lisPageServices, lisServices } from "@/lib/strapi/services";

type Props = PageProps<"/services/[slug]">;

/** Une adresse inconnue répond une vraie 404 ; un service ajouté après le build est construit à sa première visite. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = async () => adressesConnues((await lisServices()).map(({ id }) => id));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return (await lisServices()).find(({ id }) => id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await trouve(params);
  if (!service) return metadonneesIntrouvable;
  const { id, nom, intro, seo } = service;
  return metadonnees({ adresse: `/services/${id}`, titre: nom, description: intro, seo });
}

export default async function PageService({ params }: Props) {
  const service = (await trouve(params)) ?? (await introuvable(`/services/${(await params).slug}`));
  const [page, equipe, projets, { fin }] = await Promise.all([
    lisPageServices(),
    lisEquipe(),
    projetsParId(service.projets),
    lisReglages(),
  ]);
  const titres = page?.titresService;
  const adresse = `/services/${service.id}`;

  return (
    <Page
      donnees={[
        filDAriane(...(page ? [{ texte: page.nom, href: "/services" }] : []), { texte: service.nom, href: adresse }),
        donneesService(service),
      ]}
    >
      <TitrePage titre={service.titre} intro={service.intro} />
      <PhotoLarge image={service.image} ratio={2.2} />
      <ListePoints titre={titres?.points ?? ""} points={service.points} colle />
      <Gens titre={titres?.equipe ?? ""} gens={membres(equipe, service.equipe)} ton="brume" />
      {projets.length > 0 && <ProjetsLies titre={titres?.projets ?? ""} projets={projets} />}
      <AppelRendezVous
        titre={titres?.fin ?? ""}
        texte={fin.texte}
        lien={tousLesServices}
        filet={projets.length === 0}
      />
    </Page>
  );
}
