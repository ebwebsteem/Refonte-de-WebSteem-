/** Questions fréquentes. */
import "server-only";
import { questions } from "@/content/faq";
import type { Question } from "@/types/contenus";
import type { QuestionStrapi } from "@/types/strapi";
import { rangees } from "./champs";
import { lisFiches } from "./lecture";

export async function lisQuestions(): Promise<Question[]> {
  const fiches = await lisFiches<QuestionStrapi>("questions-frequentes");
  if (!fiches) return questions.map((une) => ({ id: une.question, ...une }));
  return rangees(fiches).map(({ documentId, question, reponse }) => ({ id: documentId, question, reponse }));
}
