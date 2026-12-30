"use client";

import { TRACE_FLECHE } from "../ui/Fleche";
import styles from "./HautDePage.module.css";
import { remonte, vaAuTitre } from "./remonte";

/** Bouton qui ramène en haut de la page. */
export function HautDePage({ children }: { children: React.ReactNode }) {
  const auClic = () => {
    remonte();
    vaAuTitre();
  };

  return (
    <button type="button" className={styles.haut} onClick={auClic}>
      {children}
      <svg viewBox="0 0 185 185" aria-hidden="true">
        <path d={TRACE_FLECHE} />
      </svg>
    </button>
  );
}
