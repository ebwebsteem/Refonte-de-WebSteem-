import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvisProjet } from "@/components/sections/AvisProjet";
import { Captures } from "@/components/sections/Captures";
import { PhotoPleine } from "@/components/sections/PhotoPleine";
import { PresentationProjet } from "@/components/sections/PresentationProjet";
import { ProjetSuivant } from "@/components/sections/ProjetSuivant";
import { SuiviProjet } from "@/components/sections/SuiviProjet";
import { Page } from "@/components/structure/Page";
import { pageProjet } from "@/content/pages/projet";
import { pageProjets } from "@/content/pages/projets";
import { projets } from "@/content/projets";
import { filDAriane, projet as donneesProjet } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisAvis } from "@/lib/strapi/clients";
import { visuelLocal } from "@/lib/visuels";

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
  const { id, nom, fait, image } = projet;
  return metadonnees({ adresse: `/portfolio/${id}`, titre: nom, description: `${nom} : ${fait}.`, image: visuelLocal(image) });
}

export default async function PageProjet({ params }: Props) {
  const projet = (await trouve(params)) ?? notFound();
  const contenu = pageProjet(projet);
  const { presentation, captures, suivi, suivant } = contenu;
  const avis = (await lisAvis()).find((a) => a.projet === projet.id);

  return (
    <Page
      donnees={[
        filDAriane(
          { texte: pageProjets.nom, href: "/portfolio" },
          { texte: projet.nom, href: `/portfolio/${projet.id}` },
        ),
        donneesProjet(projet, contenu),
      ]}
    >
      <PhotoPleine projet={projet} />
      <PresentationProjet {...presentation} />
      {captures && <Captures captures={captures} />}
      {suivi ? <SuiviProjet {...suivi} avis={avis} colle={!captures} /> : avis && <AvisProjet avis={avis} />}
      <ProjetSuivant {...suivant} />
    </Page>
  );
}
