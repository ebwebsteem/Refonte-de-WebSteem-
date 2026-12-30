import type { pageArticle } from "@/content/pages/blog";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";
import type { ArticleComplet } from "@/types/contenus";
import { BoutonLien } from "../ui/Bouton";
import { Lien } from "../ui/Lien";
import { LienExterne } from "../ui/LienExterne";
import { Sommaire } from "../ui/Sommaire";
import texteCommun from "../ui/texte.module.css";
import { BlocsStrapi } from "./BlocsStrapi";
import styles from "./CorpsArticle.module.css";
import { TexteLong } from "./TexteLong";

type Props = { article: ArticleComplet; textes: typeof pageArticle };

/** Le texte de l'article, son sommaire et le bouton de rendez-vous. */
export async function CorpsArticle({ article: { sommaire, texte, site }, textes }: Props) {
  const ouvert = await lisLiensOuverts();
  const bouton = ouvert(textes.bouton);
  const retour = ouvert(textes.retour);

  return (
    <TexteLong
      nomSommaire={textes.sommaire}
      sommaire={
        sommaire.length > 0 ? (
          <>
            <b>{textes.sommaire}</b>
            <Sommaire parties={sommaire} />
          </>
        ) : (
          retour && <Lien href={retour.href}>{retour.texte}</Lien>
        )
      }
    >
      {"blocs" in texte ? (
        <BlocsStrapi blocs={texte.blocs} />
      ) : (
        <>
          <p>{texte.chapo}</p>
          {texte.parties.map((partie, i) => [
            <h2 key={sommaire[i].id} id={sommaire[i].id} tabIndex={-1}>
              {partie.titre}
            </h2>,
            <p key={`${sommaire[i].id}-texte`} className={partie.texte ? undefined : texteCommun.aFournir}>
              {partie.texte ?? textes.suite}
            </p>,
          ])}
          {texte.parties.length === 0 && (
            <p className={`${texteCommun.aFournir} ${styles.manque}`}>{textes.texte}</p>
          )}
        </>
      )}
      <p className={`${texteCommun.gestes} ${styles.gestes}`}>
        {bouton && <BoutonLien href={bouton.href}>{bouton.texte}</BoutonLien>}
        {site && <LienExterne {...site} />}
      </p>
    </TexteLong>
  );
}
