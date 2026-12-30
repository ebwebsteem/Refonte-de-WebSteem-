import type { Metadata } from "next";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { ListePoints } from "@/components/sections/ListePoints";
import { OuvertureOffre } from "@/components/sections/OuvertureOffre";
import { Page } from "@/components/structure/Page";
import { prochain } from "@/content/pages/commun";
import { boutonOffre } from "@/content/pages/offre";
import { adressesConnues } from "@/lib/adresses";
import { filDAriane, offre as donneesOffre } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";
import { lisOffres } from "@/lib/strapi/offres";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { introuvable } from "@/lib/strapi/redirections";
import { lisReglages } from "@/lib/strapi/reglages";
import { lisPageServices } from "@/lib/strapi/services";
import styles from "./page.module.css";

type Props = PageProps<"/offres/[slug]">;

/** Une adresse inconnue répond une vraie 404 ; une offre ajoutée après le build est construite à sa première visite. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = async () => adressesConnues((await lisOffres()).map(({ id }) => id));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return (await lisOffres()).find(({ id }) => id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offre = await trouve(params);
  if (!offre) return metadonneesIntrouvable;
  const { id, nom, intro, seo } = offre;
  return metadonnees({ adresse: `/offres/${id}`, titre: nom, description: intro, seo });
}

export default async function PageOffre({ params }: Props) {
  const offre = (await trouve(params)) ?? (await introuvable(`/offres/${(await params).slug}`));
  const [page, { fin }, ouvert] = await Promise.all([lisPageServices(), lisReglages(), lisLiensOuverts()]);
  const { id, nom, titre, intro, points, site, lien } = offre;

  return (
    <Page
      donnees={[
        filDAriane(...(page ? [{ texte: page.nom, href: "/services" }] : []), { texte: nom, href: `/offres/${id}` }),
        donneesOffre(offre),
      ]}
    >
      <OuvertureOffre titre={titre} intro={intro} bouton={ouvert(boutonOffre)} site={site} />
      <ListePoints titre={page?.titresOffre.points ?? ""} points={points}>
        {lien && (
          <p className={styles.enSavoirPlus}>
            {lien.intro && `${lien.intro}\u00a0: `}
            <a href={lien.href} target="_blank" rel="noopener">
              {lien.texte}
            </a>
          </p>
        )}
      </ListePoints>
      <AppelRendezVous
        titre={page?.titresOffre.fin ?? ""}
        texte={fin.texte}
        lien={{ texte: fin.lien, href: prochain.lien.href }}
      />
    </Page>
  );
}
