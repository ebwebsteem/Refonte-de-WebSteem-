import { QuestionsFrequentes } from "@/components/sections/QuestionsFrequentes";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { filDAriane, questionsReponses } from "@/lib/donnees-structurees";
import { metadonneesPage } from "@/lib/page";
import { lisQuestions } from "@/lib/strapi/faq";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import { lisTextes } from "@/lib/strapi/pages";
import { introuvable } from "@/lib/strapi/redirections";

const adresse = "/faq";

export const generateMetadata = () => metadonneesPage(adresse);

export default async function PageFaq() {
  const { nom, titre, intro, encadre } = (await lisTextes(adresse)) ?? (await introuvable(adresse));
  const [questions, ouvert] = await Promise.all([lisQuestions(), lisLiensOuverts()]);

  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse }), ...questionsReponses(questions)]}>
      <TitrePage titre={titre} intro={intro} />
      <QuestionsFrequentes aide={{ ...encadre, lien: ouvert(encadre.lien) }} questions={questions} />
    </Page>
  );
}
