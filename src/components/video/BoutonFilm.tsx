"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/types/contenus";
import styles from "./BoutonFilm.module.css";

type Film = Pick<Video, "titre" | "youtube" | "fichier">;

/**
 * Bouton qui ouvre la vidéo d'Emmanuel en grand. Le lecteur n'existe dans la
 * page qu'entre le clic et la fermeture : rien n'est chargé avant, et le son
 * s'arrête en fermant.
 */
export function BoutonFilm({ film, ...props }: React.ComponentProps<"button"> & { film: Film }) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const [ouvert, setOuvert] = useState(false);

  // Page quittée par le bouton « Précédent » pendant la lecture : on ferme
  useEffect(() => {
    const dialogue = fenetre.current;
    return () => dialogue?.close();
  }, []);

  const ouvre = () => {
    setOuvert(true);
    fenetre.current?.showModal();
  };

  return (
    <>
      <button {...props} type="button" onClick={ouvre} />
      <dialog
        ref={fenetre}
        className={styles.film}
        aria-label={film.titre}
        onClose={() => setOuvert(false)}
        // Un clic à côté de la vidéo la ferme aussi
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <button type="button" className={styles.fermer} aria-label="Fermer la vidéo" onClick={() => fenetre.current?.close()}>
          ×
        </button>
        <div className={styles.ecran}>{ouvert && <Lecteur {...film} />}</div>
      </dialog>
    </>
  );
}

function Lecteur({ titre, youtube, fichier }: Film) {
  if (fichier) return <video src={fichier} controls autoPlay playsInline />;
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
      title={titre}
      allow="autoplay; encrypted-media"
      allowFullScreen
    />
  );
}
