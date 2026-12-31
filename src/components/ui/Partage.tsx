import type { pageArticle } from "@/content/pages/blog";
import { adresseComplete } from "@/lib/seo";
import { CopierLien } from "./CopierLien";
import styles from "./Partage.module.css";

type Props = { titre: string; adresse: string; textes: (typeof pageArticle)["partage"] };

/** Partage d'une page par de simples liens : rien n'est chargé depuis les réseaux sociaux. */
export function Partage({ titre, adresse, textes }: Props) {
  const url = encodeURIComponent(adresseComplete(adresse));
  const reseaux = [
    { nom: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { nom: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
  ];

  return (
    <div className={styles.partage}>
      <b>{textes.titre}</b>
      {reseaux.map(({ nom, href }) => (
        <a key={nom} href={href} target="_blank" rel="noopener" aria-label={`${nom} (nouvel onglet)`}>
          {nom}
        </a>
      ))}
      <a href={`mailto:?subject=${encodeURIComponent(titre)}&body=${url}`}>{textes.email}</a>
      <CopierLien textes={textes} />
    </div>
  );
}
