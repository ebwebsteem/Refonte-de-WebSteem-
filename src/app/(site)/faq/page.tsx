import { QuestionsFrequentes } from "@/components/sections/QuestionsFrequentes";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageFaq } from "@/content/pages/faq";
import { filDAriane, questionsReponses } from "@/lib/donnees-structurees";
import { metadonnees } from "@/lib/seo";

const { nom, titre, aide, questions } = pageFaq;

export const generateMetadata = () => metadonnees({ adresse: "/faq", titre: nom, description: titre });

export default function PageFaq() {
  return (
    <Page donnees={[filDAriane({ texte: nom, href: "/faq" }), questionsReponses(questions)]}>
      <TitrePage titre={titre} />
      <QuestionsFrequentes aide={aide} questions={questions} />
    </Page>
  );
}
