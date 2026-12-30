import styles from "./Faits.module.css";

/** Fiche : un intitulé et sa valeur sur chaque ligne. */
export function Faits({ faits }: { faits: { nom: string; valeur: string }[] }) {
  return (
    <dl className={styles.faits}>
      {faits.map(({ nom, valeur }) => (
        <div key={nom}>
          <dt>{nom}</dt>
          <dd>{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
