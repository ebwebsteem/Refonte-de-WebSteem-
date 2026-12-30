import type { Metadata } from "next";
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
import { Vignette } from "@/components/video/Vignette";
import { accueil, paroles } from "@/content/accueil";
import { equipe, membres, partenaires } from "@/content/equipe";
import { services } from "@/content/services";
import { video } from "@/content/video";
import { getDerniersArticles } from "@/lib/articles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Seuls les champs affichés partent vers le navigateur. */
const servicesEpingles: ServiceEpingle[] = services.map((s) => ({
  id: s.id,
  nomCourt: s.nomCourt,
  titre: s.titre,
  intro: s.intro,
  points: s.points,
  avec: membres(s.equipe)
    .map((membre) => membre.nom)
    .join(", "),
}));

export default async function PageAccueil() {
  const articles = await getDerniersArticles(3);
  const { agence, partenaires: autour, ...apercu } = accueil.equipe;
  const { lien, ...capCroissance } = accueil.capCroissance;

  return (
    <Page>
      <Parcours>
        <Ouverture {...accueil.ouverture} />
        <BandeLogos logos={accueil.logos} />
        <ServicesEpingles {...accueil.services} services={servicesEpingles} />
        <ChoixProjets {...accueil.projets} />
        <ApercuEquipe
          {...apercu}
          groupes={[
            { nom: agence, gens: equipe, colonnes: "quatre" },
            { nom: autour, gens: partenaires, colonnes: "huit" },
          ]}
        />
        <Paroles {...paroles} />
        <Appel ton="bleu" {...capCroissance}>
          <Lien href={lien.href}>{lien.texte}</Lien>
        </Appel>
        <DerniersArticles {...accueil.blog} articles={articles} />
        <OnEnParle {...accueil.final} />
      </Parcours>
      <Vignette titre={video.titre} {...video.vignette} />
    </Page>
  );
}
