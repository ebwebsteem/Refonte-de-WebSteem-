import styles from "./Faits.module.css";

type Props = {
  /** Avec « href », la valeur est un lien vers un autre site, dans un nouvel onglet */
  faits: { nom: string; valeur: string; href?: string }[];
};

/** Fiche : un intitulé et sa valeur sur chaque ligne. */
export function Faits({ faits }: Props) {
  return (
    <dl className={styles.faits}>
      {faits.map(({ nom, valeur, href }) => (
        <div key={nom}>
          <dt>{nom}</dt>
          <dd>
            {href ? (
              <a href={href} target="_blank" rel="noopener">
                {valeur}
              </a>
            ) : (
              valeur
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
