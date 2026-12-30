import type { Reglages } from "@/types/contenus";

/** « Appelez le 06… ou écrivez à … », avec ce qui est rempli dans les réglages. Vide s'il n'y a rien. */
export function joindre({ telephone, email }: Pick<Reglages, "telephone" | "email">): string {
  const phrase = [telephone && `appelez le ${telephone.texte}`, email && `écrivez à ${email}`]
    .filter(Boolean)
    .join(" ou ");
  return phrase && phrase[0].toUpperCase() + phrase.slice(1);
}
