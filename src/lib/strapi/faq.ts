/** Questions fréquentes. */
import "server-only";
import { questions } from "@/content/faq";
import type { Question } from "@/types/contenus";
import type { QuestionStrapi } from "@/types/strapi";
import { complets, rangees } from "./champs";
import { lisFiches } from "./lecture";
import { sansMentions } from "./mentions";

export async function lisQuestions(): Promise<Question[]> {
  const fiches = await lisFiches<QuestionStrapi>("questions-frequentes");
  const toutes = fiches
    ? rangees(fiches).map(({ documentId, question, reponse }) => ({ id: documentId, question, reponse }))
    : sansMentions(questions).map((une) => ({ id: une.question, ...une }));
  return complets(toutes, "question", "reponse");
}
