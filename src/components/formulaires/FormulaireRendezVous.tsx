"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { envoieDemande } from "@/app/(site)/contact/actions";
import { insecables } from "@/lib/typographie";
import { AvecAparte } from "../ui/AvecAparte";
import { Bouton } from "../ui/Bouton";
import { ameneAuTitre } from "./amene";
import { aucunChoix, Calendrier, Heures } from "./Calendrier";
import { nomDuCreneau } from "./creneau";
import { demandeVide, verifieAdresse, type Champ, type Erreur } from "./demande";
import commun from "./formulaire.module.css";
import styles from "./FormulaireRendezVous.module.css";
import { MessageEchec, type Joindre } from "./MessageEchec";
import { Saisies } from "./Saisies";
import { useEnvoi } from "./useEnvoi";

type Props = {
  /** À côté du calendrier, avant le choix d'un jour */
  invite: string;
  joindre: Joindre;
};

/** Le calendrier, puis les coordonnées, puis la confirmation. Le créneau est proposé, jamais réservé. */
export function FormulaireRendezVous({ invite, joindre }: Props) {
  const [etape, setEtape] = useState<"calendrier" | "coordonnees" | "partie">("calendrier");
  const [choix, setChoix] = useState(aucunChoix);
  const [demande, setDemande] = useState(demandeVide);
  const [erreur, setErreur] = useState("");
  const { enCours, echec, oublieEchec, cleDe, envoie } = useEnvoi();
  const tout = useRef<HTMLDivElement>(null);
  const formulaire = useRef<HTMLFormElement>(null);
  const piege = useRef<HTMLInputElement>(null);

  function vaA(suivante: typeof etape) {
    flushSync(() => {
      setEtape(suivante);
      setErreur("");
      oublieEchec();
    });
    ameneAuTitre(tout.current);
  }

  function signale({ champ, message }: Erreur) {
    setErreur(message);
    oublieEchec();
    const cible = formulaire.current?.elements.namedItem(champ);
    if (cible instanceof HTMLElement) cible.focus();
  }

  function remplit(champ: Champ, valeur: string) {
    setDemande((avant) => ({ ...avant, [champ]: valeur }));
    setErreur("");
  }

  async function valide(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const probleme = verifieAdresse(demande);
    if (probleme) return signale(probleme);

    const { jour, heure } = choix;
    const reponse = await envoie(() =>
      envoieDemande({
        origine: "Rendez-vous",
        demande,
        creneau: { jour, heure },
        cle: cleDe({ ...demande, jour, heure }),
        piege: piege.current?.value ?? "",
      }),
    );
    if (reponse && "erreur" in reponse) signale(reponse.erreur);
    else if (reponse && "partie" in reponse) vaA("partie");
  }

  let boite;
  let aparte;
  if (etape === "calendrier") {
    boite = (
      <div className={commun.boite}>
        <Calendrier choix={choix} surChoix={setChoix} />
      </div>
    );
    aparte = choix.jour ? (
      <Heures choix={choix} surChoix={setChoix} action="Continuer avec" surValide={() => vaA("coordonnees")} />
    ) : (
      <>
        <h2>{invite}</h2>
        {joindre.telephone && <p>{`Ou appelez le ${joindre.telephone.texte}.`}</p>}
      </>
    );
  } else if (etape === "coordonnees") {
    boite = (
      <form ref={formulaire} className={commun.boite} onSubmit={valide} noValidate>
        <fieldset className={commun.groupe}>
          <legend tabIndex={-1}>{insecables("Qui Emmanuel va-t-il rencontrer ?")}</legend>
          <Saisies
            champs={["prenom", "nom", "email", "telephone"]}
            demande={demande}
            remplit={remplit}
            piege={piege}
          />
        </fieldset>
        {echec ? (
          <MessageEchec raison={echec} {...joindre} />
        ) : (
          <p className={commun.erreur} role="alert">
            {erreur}
          </p>
        )}
        <div className={commun.pied}>
          <Bouton type="submit" aria-disabled={enCours}>
            {echec ? "Réessayer" : "Proposer ce créneau"}
          </Bouton>
        </div>
      </form>
    );
    aparte = (
      <>
        <h2>{nomDuCreneau(choix)}</h2>
        <p>
          <button type="button" className={styles.reprendre} onClick={() => vaA("calendrier")}>
            Changer de créneau
          </button>
        </p>
      </>
    );
  } else {
    boite = (
      <div className={commun.boite}>
        <h2 tabIndex={-1}>Votre créneau est proposé.</h2>
        <p>
          {nomDuCreneau(choix)}. Emmanuel vous le confirme par e-mail à <b>{demande.email.trim()}</b>.
        </p>
      </div>
    );
  }

  return (
    <div ref={tout}>
      <AvecAparte aparte={aparte} vivant={etape === "calendrier"}>
        {boite}
      </AvecAparte>
    </div>
  );
}
