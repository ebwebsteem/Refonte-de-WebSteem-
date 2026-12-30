import type { Metadata } from "next";
import { AvisProjet } from "@/components/sections/AvisProjet";
import { Captures } from "@/components/sections/Captures";
import { PhotoPleine } from "@/components/sections/PhotoPleine";
import { PresentationProjet } from "@/components/sections/PresentationProjet";
import { ProjetSuivant } from "@/components/sections/ProjetSuivant";
import { SuiviProjet } from "@/components/sections/SuiviProjet";
import { Page } from "@/components/structure/Page";
import { textesProjet } from "@/content/pages/projet";
import { adressesConnues } from "@/lib/adresses";
import { filDAriane, projet as donneesProjet } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisAvis } from "@/lib/strapi/clients";
import { lisTextes } from "@/lib/strapi/pages";
import { lisProjets } from "@/lib/strapi/projets";
import { introuvable } from "@/lib/strapi/redirections";

type Props = PageProps<"/portfolio/[slug]">;

/** Une adresse inconnue répond une vraie 404 ; un projet ajouté après le build est construit à sa première visite. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = async () => adressesConnues((await lisProjets()).map(({ id }) => id));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const projet = (await lisProjets()).find(({ id }) => id === slug);
  if (!projet) return metadonneesIntrouvable;
  const { id, nom, fait, image, seo } = projet;
  return metadonnees({
    adresse: `/portfolio/${id}`,
    titre: nom,
    description: fait ? `${nom} : ${fait}.` : nom,
    image,
    seo,
  });
}

export default async function PageProjet({ params }: Props) {
  const [{ slug }, projets, tousLesAvis, page] = await Promise.all([
    params,
    lisProjets(),
    lisAvis(),
    lisTextes("/portfolio"),
  ]);
  const projet = projets.find(({ id }) => id === slug) ?? (await introuvable(`/portfolio/${slug}`));
  const { id, nom, titre, intro, manque, faits, captures, suivi } = projet;
  const avis = tousLesAvis.find((a) => a.projet === id);
  const suivant = projets[(projets.indexOf(projet) + 1) % projets.length];

  return (
    <Page
      donnees={[
        filDAriane(...(page ? [{ texte: page.nom, href: "/portfolio" }] : []), { texte: nom, href: `/portfolio/${id}` }),
        donneesProjet(projet),
      ]}
    >
      <PhotoPleine projet={projet} />
      <PresentationProjet titre={titre} intro={intro} manque={manque} faits={faits} />
      {captures.length > 0 && <Captures captures={captures} />}
      {suivi ? (
        <SuiviProjet {...suivi} avis={avis} colle={captures.length === 0} />
      ) : (
        avis && <AvisProjet avis={avis} />
      )}
      {suivant.id !== id && <ProjetSuivant {...textesProjet.suivant} projet={suivant} />}
    </Page>
  );
}
