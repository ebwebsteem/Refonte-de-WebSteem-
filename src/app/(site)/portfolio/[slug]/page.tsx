import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisProjet } from "@/components/sections/AvisProjet";
import { Captures } from "@/components/sections/Captures";
import { PhotoPleine } from "@/components/sections/PhotoPleine";
import { PresentationProjet } from "@/components/sections/PresentationProjet";
import { ProjetSuivant } from "@/components/sections/ProjetSuivant";
import { SuiviProjet } from "@/components/sections/SuiviProjet";
import { Page } from "@/components/structure/Page";
import { metadonneesIntrouvable } from "@/content/pages/introuvable";
import { pageProjet } from "@/content/pages/projet";
import { projets } from "@/content/projets";

type Props = PageProps<"/portfolio/[slug]">;

/** Pages entièrement construites à l'avance : une adresse inconnue répond une vraie 404. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = () => projets.map(({ id }) => ({ slug: id }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return projets.find((p) => p.id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projet = await trouve(params);
  if (!projet) return metadonneesIntrouvable;
  const { id, nom, fait } = projet;
  return { title: nom, description: `${nom} : ${fait}.`, alternates: { canonical: `/portfolio/${id}` } };
}

export default async function PageProjet({ params }: Props) {
  const projet = (await trouve(params)) ?? notFound();
  const { presentation, captures, suivi, avis, suivant } = pageProjet(projet);

  return (
    <Page>
      <PhotoPleine projet={projet} />
      <PresentationProjet {...presentation} />
      {captures && <Captures captures={captures} />}
      {suivi ? <SuiviProjet {...suivi} avis={avis} colle={!captures} /> : avis && <AvisProjet avis={avis} />}
      <ProjetSuivant {...suivant} />
    </Page>
  );
}
