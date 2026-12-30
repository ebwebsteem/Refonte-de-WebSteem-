import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppelRendezVous } from "@/components/sections/AppelRendezVous";
import { ProjetsLies } from "@/components/sections/ProjetsLies";
import { Proximite } from "@/components/sections/Proximite";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageAgence } from "@/content/pages/agence";
import { pageServices } from "@/content/pages/services";
import { villes } from "@/content/villes";
import { agenceLocale, filDAriane } from "@/lib/donnees-structurees";
import { metadonnees, metadonneesIntrouvable } from "@/lib/seo";

type Props = PageProps<"/agence-web/[slug]">;

/** Pages entièrement construites à l'avance : une adresse inconnue répond une vraie 404. */
export const ensureStatic = "navigation";
/** La page arrive d'un bloc, sans écran d'attente : c'est ce qui permet la vraie 404. */
export const instant = false;

export const generateStaticParams = () => villes.map(({ id }) => ({ slug: id }));

async function trouve(params: Props["params"]) {
  const { slug } = await params;
  return villes.find((v) => v.id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ville = await trouve(params);
  if (!ville) return metadonneesIntrouvable;
  const { nom, intro } = pageAgence(ville);
  return metadonnees({ adresse: `/agence-web/${ville.id}`, titre: nom, description: intro });
}

export default async function PageAgence({ params }: Props) {
  const ville = (await trouve(params)) ?? notFound();
  const { nom, titre, intro, proximite, projets, fin } = pageAgence(ville);

  return (
    <Page
      donnees={[
        filDAriane({ texte: pageServices.nom, href: "/services" }, { texte: nom, href: `/agence-web/${ville.id}` }),
        agenceLocale(nom, intro, ville),
      ]}
    >
      <TitrePage titre={titre} intro={intro} />
      <Proximite {...proximite} />
      {projets.length > 0 ? <ProjetsLies projets={projets} ton="brume" /> : <AppelRendezVous {...fin} />}
    </Page>
  );
}
