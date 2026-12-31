import Link from "next/link";
import type { Champ, Demande } from "./demande";
import styles from "./formulaire.module.css";

const SAISIES = {
  prenom: { intitule: "Prénom *", autoComplete: "given-name" },
  nom: { intitule: "Nom *", autoComplete: "family-name" },
  entreprise: { intitule: "Entreprise ou association", autoComplete: "organization" },
  fonction: { intitule: "Fonction", autoComplete: "organization-title" },
  email: { intitule: "E-mail *", autoComplete: "email", type: "email", inputMode: "email" },
  telephone: { intitule: "Téléphone", autoComplete: "tel", type: "tel", inputMode: "tel" },
} as const;

type Props = {
  champs: readonly (keyof typeof SAISIES)[];
  demande: Demande;
  remplit: (champ: Champ, valeur: string) => void;
  piege: React.Ref<HTMLInputElement>;
};

/** Qui êtes-vous : les mêmes champs pour un contact et pour un rendez-vous. */
export function Saisies({ champs, demande, remplit, piege }: Props) {
  return (
    <div className={styles.champs}>
      {/* Piège à robots : hors de l'écran, du clavier et des lecteurs d'écran */}
      <input ref={piege} className={styles.piege} name="site_web" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {champs.map((nom) => {
        const { intitule, ...attributs } = SAISIES[nom];
        return (
          <label key={nom}>
            {intitule}
            <input name={nom} {...attributs} value={demande[nom]} onChange={(e) => remplit(nom, e.target.value)} />
          </label>
        );
      })}
      <label className={styles.tout}>
        Message
        <textarea
          name="message"
          rows={3}
          value={demande.message}
          onChange={(e) => remplit("message", e.target.value)}
        />
      </label>
      <label className={`${styles.tout} ${styles.case}`}>
        <input
          type="checkbox"
          name="ok"
          value="oui"
          checked={demande.ok === "oui"}
          onChange={(e) => remplit("ok", e.target.checked ? "oui" : "")}
        />
        <span>
          J’accepte la <Link href="/politique-de-confidentialite">politique de confidentialité</Link> *
        </span>
      </label>
    </div>
  );
}
