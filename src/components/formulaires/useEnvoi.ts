import { useRef, useState } from "react";
import type { Echec, Reponse } from "./demande";

/** 16 octets au hasard, en hexadécimal. */
const tireUneCle = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (octet) => octet.toString(16).padStart(2, "0")).join("");

/** Un seul envoi à la fois, et la raison du dernier échec. */
export function useEnvoi() {
  const [enCours, setEnCours] = useState(false);
  const [echec, setEchec] = useState<Echec | null>(null);
  /** Change tout de suite, contrairement à enCours : c'est lui qui arrête un double clic */
  const occupe = useRef(false);
  const derniere = useRef({ cle: "", contenu: "" });

  /** La même demande garde sa clé d'un essai à l'autre. Une demande modifiée en reçoit une neuve. */
  function cleDe(demande: Record<string, string>) {
    const contenu = JSON.stringify(demande);
    if (derniere.current.contenu !== contenu) derniere.current = { cle: tireUneCle(), contenu };
    return derniere.current.cle;
  }

  /** Rend undefined si un envoi est déjà en route. Réseau coupé : c'est une panne comme une autre. */
  async function envoie(action: () => Promise<Reponse>): Promise<Reponse | undefined> {
    if (occupe.current) return undefined;
    occupe.current = true;
    setEnCours(true);
    setEchec(null);
    const reponse = await action().catch((): Reponse => ({ echec: "panne" }));
    occupe.current = false;
    setEnCours(false);
    if ("echec" in reponse) setEchec(reponse.echec);
    return reponse;
  }

  return { enCours, echec, oublieEchec: () => setEchec(null), cleDe, envoie };
}
