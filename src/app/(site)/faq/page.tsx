import type { Metadata } from "next";
import { QuestionsFrequentes } from "@/components/sections/QuestionsFrequentes";
import { TitrePage } from "@/components/sections/TitrePage";
import { Page } from "@/components/structure/Page";
import { pageFaq } from "@/content/pages/faq";

const { nom, titre, aide, questions } = pageFaq;

export const metadata: Metadata = { title: nom, description: titre, alternates: { canonical: "/faq" } };

export default function PageFaq() {
  return (
    <Page>
      <TitrePage titre={titre} />
      <QuestionsFrequentes aide={aide} questions={questions} />
    </Page>
  );
}
