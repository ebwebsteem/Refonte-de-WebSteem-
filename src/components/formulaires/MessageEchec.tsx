import type { Reglages } from "@/types/contenus";
import type { Echec } from "./demande";
import styles from "./formulaire.module.css";

/** Le téléphone et l'e-mail de l'agence, donnés quand un envoi échoue. */
export type Joindre = Pick<Reglages, "telephone" | "email">;

type Props = Joindre & {
  raison: Echec;
  /** Le créneau d'une demande déjà partie : elle, au moins, est arrivée */
  creneauSeul?: boolean;
};

const EXPLICATIONS: Record<Echec, string> = {
  panne: "",
  limite: "Vous avez déjà fait cinq envois en une heure.",
  creneau: "Ce créneau n’est plus proposé. Choisissez-en un autre.",
  perimee: "Il est trop tard pour ajouter un créneau à cette demande.",
};

/** Ce qui n'est pas parti, pourquoi, et comment joindre l'agence autrement. */
export function MessageEchec({ raison, creneauSeul, telephone, email }: Props) {
  return (
    <div className={styles.echec} role="alert">
      <p>
        <b>{creneauSeul ? "Votre créneau n’est pas parti." : "Votre demande n’est pas partie."}</b>{" "}
        {EXPLICATIONS[raison]}
      </p>
      {creneauSeul && <p>Votre demande, elle, est bien arrivée : Emmanuel vous recontacte.</p>}
      {(telephone || email) && (
        <p>
          Vous pouvez aussi{" "}
          {telephone && (
            <>
              appeler le <a href={telephone.href}>{telephone.texte}</a>
            </>
          )}
          {telephone && email && " ou "}
          {email && (
            <>
              écrire à <a href={`mailto:${email}`}>{email}</a>
            </>
          )}
          .
        </p>
      )}
    </div>
  );
}
