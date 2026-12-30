"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { video } from "@/content/video";
import styles from "./BoutonFilm.module.css";

/**
 * Bouton qui ouvre la vidéo d'Emmanuel en grand. Le lecteur n'existe dans la
 * page qu'entre le clic et la fermeture : rien n'est chargé avant, et le son
 * s'arrête en fermant.
 */
export function BoutonFilm(props: React.ComponentProps<"button">) {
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
        aria-label={video.titre}
        onClose={() => setOuvert(false)}
        // Un clic à côté de la vidéo la ferme aussi
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <button type="button" className={styles.fermer} aria-label="Fermer la vidéo" onClick={() => fenetre.current?.close()}>
          ×
        </button>
        <div className={styles.ecran}>{ouvert && <Lecteur />}</div>
      </dialog>
    </>
  );
}

function Lecteur() {
  if (video.fichier) return <video src={video.fichier} controls autoPlay playsInline />;
  if (video.youtube) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
        title={video.titre}
        allow="autoplay; encrypted-media; fullscreen"
        allowFullScreen
      />
    );
  }
  const { image, titre, manque } = video.attente;
  return (
    <div className={styles.attente}>
      <Image src={image} alt="" width={280} height={280} loading="eager" />
      <p>
        <b>{titre}</b>
        {manque}
      </p>
    </div>
  );
}
