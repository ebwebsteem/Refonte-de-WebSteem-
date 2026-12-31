"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ajouteCreneau, envoieDemande } from "@/app/(site)/contact/actions";
import type { questionsContact } from "@/content/pages/contact";
import { insecables } from "@/lib/typographie";
import { Bouton } from "../ui/Bouton";
import texteCommun from "../ui/texte.module.css";
import { ameneAuTitre } from "./amene";
import { aucunChoix, Calendrier, Heures } from "./Calendrier";
import calendrier from "./Calendrier.module.css";
import { nomDuCreneau } from "./creneau";
import { demandeVide, verifieAdresse, verifieChoix, type Champ, type Erreur } from "./demande";
import styles from "./FormulaireContact.module.css";
import commun from "./formulaire.module.css";
import { MessageEchec, type Joindre } from "./MessageEchec";
import { Saisies } from "./Saisies";
import { useEnvoi } from "./useEnvoi";

type Props = {
  questions: typeof questionsContact;
  /** Titre de la dernière étape, celle des coordonnées */
  adresse: string;
  joindre: Joindre;
};

/**
 * Formulaire en quatre étapes : trois questions à choix, puis les coordonnées.
 * La demande part à la fin de la quatrième. Le créneau vient après, en plus :
 * un visiteur qui n'en propose pas a déjà fini.
 */
export function FormulaireContact({ questions, adresse, joindre }: Props) {
  const total = questions.length + 1;
  const PARTIE = total + 1;
  const CRENEAU = total + 2;
  const [demande, setDemande] = useState(demandeVide);
  /** « va » ou « vient » : le côté par lequel l'étape arrive. Vide au premier affichage. */
  const [{ etape, sens }, setPlace] = useState({ etape: 1, sens: "" });
  const [erreur, setErreur] = useState("");
  const [choix, setChoix] = useState(aucunChoix);
  const { enCours, echec, oublieEchec, cleDe, envoie } = useEnvoi();
  const boite = useRef<HTMLFormElement>(null);
  const piege = useRef<HTMLInputElement>(null);
  /** La clé de la demande partie : elle permet d'y ajouter un créneau */
  const clePartie = useRef("");

  const question = questions[etape - 1];

  /** Change d'étape et place le focus sur son titre. */
  function vaA(suivante: number) {
    flushSync(() => {
      setPlace({ etape: suivante, sens: suivante > etape ? "va" : "vient" });
      setErreur("");
      oublieEchec();
    });
    if (suivante > total) ameneAuTitre(boite.current);
    else boite.current?.querySelector<HTMLElement>("legend")?.focus({ preventScroll: true });
  }

  function signale({ champ, message }: Erreur) {
    setErreur(message);
    oublieEchec();
    const cible = boite.current?.elements.namedItem(champ);
    if (cible instanceof HTMLElement) cible.focus();
  }

  function remplit(champ: Champ, valeur: string) {
    setDemande((avant) => ({ ...avant, [champ]: valeur }));
    setErreur("");
  }

  async function valide(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (etape > total) return;
    const probleme = question ? verifieChoix(demande, etape - 1) : verifieAdresse(demande);
    if (probleme) return signale(probleme);
    if (question) return vaA(etape + 1);

    const cle = cleDe(demande);
    const reponse = await envoie(() =>
      envoieDemande({ origine: "Contact", demande, cle, piege: piege.current?.value ?? "" }),
    );
    if (reponse && "erreur" in reponse) return signale(reponse.erreur);
    if (reponse && "partie" in reponse) {
      clePartie.current = cle;
      vaA(PARTIE);
    }
  }

  async function proposeCreneau() {
    const reponse = await envoie(() => ajouteCreneau({ cle: clePartie.current, creneau: choix }));
    if (reponse && "partie" in reponse) vaA(CRENEAU + 1);
  }

  let contenu;
  if (etape === PARTIE) {
    contenu = (
      <>
        <h2 tabIndex={-1}>Votre demande est partie.</h2>
        <p>
          Emmanuel vous recontacte à <b>{demande.email.trim()}</b>
          {demande.telephone.trim() && (
            <>
              {" "}
              ou au <b className={styles.telephone}>{demande.telephone.trim()}</b>
            </>
          )}
          . Vous n’avez rien d’autre à faire.
        </p>
        <div className={styles.ensuite}>
          <h3>{insecables("Vous préférez fixer un moment ?")}</h3>
          <p>Proposez un créneau à Emmanuel, il vous le confirme par e-mail.</p>
          <p className={commun.pied}>
            <Bouton onClick={() => vaA(CRENEAU)}>Proposer un créneau</Bouton>
          </p>
        </div>
      </>
    );
  } else if (etape === CRENEAU) {
    contenu = (
      <>
        <h2 tabIndex={-1}>
          Quand <span className={styles.telephone}>êtes-vous</span> {insecables("disponible ?")}
        </h2>
        <Calendrier choix={choix} surChoix={setChoix} />
        <div className={calendrier.dessous} aria-live="polite">
          {choix.jour && (
            <Heures
              choix={choix}
              surChoix={setChoix}
              action={echec ? "Réessayer avec" : "Proposer"}
              surValide={proposeCreneau}
              enCours={enCours}
            >
              {echec && <MessageEchec raison={echec} creneauSeul {...joindre} />}
            </Heures>
          )}
        </div>
      </>
    );
  } else if (etape > CRENEAU) {
    contenu = (
      <>
        <h2 tabIndex={-1}>Votre créneau est proposé.</h2>
        <p>
          {nomDuCreneau(choix)}. Emmanuel vous le confirme par e-mail à <b>{demande.email.trim()}</b>.
        </p>
      </>
    );
  } else {
    contenu = (
      <>
        <span className={texteCommun.note}>{`Étape ${etape} sur ${total}`}</span>
        <div className={styles.jauge} aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} className={i < etape ? styles.faite : undefined} />
          ))}
        </div>
        <div className={styles.rail}>
          <fieldset key={etape} className={`${commun.groupe} ${styles[sens] ?? ""}`.trim()}>
            <legend tabIndex={-1}>{insecables(question ? question.question : adresse)}</legend>
            {question ? (
              <div className={commun.options}>
                {question.reponses.map((reponse) => (
                  <label key={reponse}>
                    <input
                      type="radio"
                      name={question.nom}
                      value={reponse}
                      checked={demande[question.nom] === reponse}
                      onChange={() => remplit(question.nom, reponse)}
                    />
                    {reponse}
                  </label>
                ))}
              </div>
            ) : (
              <Saisies
                champs={["prenom", "nom", "entreprise", "fonction", "email", "telephone"]}
                demande={demande}
                remplit={remplit}
                piege={piege}
              />
            )}
          </fieldset>
        </div>
        {echec ? (
          <MessageEchec raison={echec} {...joindre} />
        ) : (
          <p className={commun.erreur} role="alert">
            {erreur}
          </p>
        )}
        <div className={commun.pied}>
          {etape > 1 && (
            <Bouton clair onClick={() => vaA(etape - 1)}>
              Retour
            </Bouton>
          )}
          <Bouton type="submit" aria-disabled={enCours}>
            {question ? "Continuer" : echec ? "Réessayer" : "Envoyer ma demande"}
          </Bouton>
        </div>
      </>
    );
  }

  return (
    <form ref={boite} className={commun.boite} onSubmit={valide} noValidate>
      {contenu}
    </form>
  );
}
