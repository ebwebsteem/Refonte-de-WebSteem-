import { QuestionsFrequentes } from "@/components/sections/QuestionsFrequentes";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageFaq } from "@/content/pages/faq";
import { filDAriane, questionsReponses } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";
import { lisQuestions } from "@/lib/strapi/faq";

const { nom, titre, aide } = pageFaq;

export const generateMetadata = () => metadonnees({ adresse: "/faq", titre: nom, description: titre });

export default async function PageFaq() {
  const questions = await lisQuestions();

  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/faq" }), questionsReponses(questions)]}>
      <TitrePage titre={titre} />
      <QuestionsFrequentes aide={aide} questions={questions} />
    </Page>
  );
}
