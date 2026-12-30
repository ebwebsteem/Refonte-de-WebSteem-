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
import { services } from "@/content/services";

type Props = PageProps<"/services/[slug]">;

/** Pages entièrement construites à l'avance : une adresse inconnue répond une vraie 404. */
export const ensureStatic = "navigation";

export const generateStaticParams = () => services.map(({ id }) => ({ slug: id }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return services.find((s) => s.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, nom, intro } = await trouve(params);
  return { title: nom, description: intro, alternates: { canonical: `/services/${id}` } };
}

export default async function PageService({ params }: Props) {
  const service = await trouve(params);
  const { points, equipe, projets, fin } = pageService(service);
  const avecProjets = projets.projets.length > 0;

  return (
    <Page>
      <TitrePage titre={service.titre} intro={service.intro} />
      <PhotoLarge image={service.image} ratio={2.2} />
      <ListePoints {...points} colle />
      <Gens {...equipe} ton="brume" />
      {avecProjets && <ProjetsLies {...projets} />}
      <AppelRendezVous {...fin} filet={!avecProjets} />
    </Page>
  );
}
