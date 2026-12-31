import styles from "./LienEvitement.module.css";

/** Premier arrêt au clavier : saute l'en-tête et va droit au contenu. */
export function LienEvitement() {
  return (
    <a className={styles.saut} href="#contenu">
      Aller au contenu
    </a>
  );
}
