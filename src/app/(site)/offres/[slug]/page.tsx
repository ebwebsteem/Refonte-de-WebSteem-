import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { ListePoints } from "@/components/sections/ListePoints";
import { OuvertureOffre } from "@/components/sections/OuvertureOffre";
import { Page } from "@/components/structure/Page";
import { metadonneesIntrouvable } from "@/content/pages/introuvable";
import { offres } from "@/content/offres";
import { pageOffre } from "@/content/pages/offre";
import styles from "./page.module.css";

type Props = PageProps<"/offres/[slug]">;

/** Pages entièrement construites à l'avance : une adresse inconnue répond une vraie 404. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = () => offres.map(({ id }) => ({ slug: id }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return offres.find((o) => o.id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offre = await trouve(params);
  if (!offre) return metadonneesIntrouvable;
  const { id, nom, intro } = offre;
  return { title: nom, description: intro, alternates: { canonical: `/offres/${id}` } };
}

export default async function PageOffre({ params }: Props) {
  const { ouverture, points, enSavoirPlus, fin } = pageOffre((await trouve(params)) ?? notFound());

  return (
    <Page>
      <OuvertureOffre {...ouverture} />
      <ListePoints {...points}>
        {enSavoirPlus && (
          <p className={styles.enSavoirPlus}>
            {enSavoirPlus.texte}{" "}
            <a href={enSavoirPlus.lien.href} target="_blank" rel="noopener">
              {enSavoirPlus.lien.texte}
            </a>
          </p>
        )}
      </ListePoints>
      <AppelRendezVous {...fin} />
    </Page>
  );
}
