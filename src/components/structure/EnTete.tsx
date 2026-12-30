"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { LienTexte } from "@/types/contenus";
import { position, suisDefilement } from "../animations/defilement";
import { BoutonLien } from "../ui/Bouton";
import styles from "./EnTete.module.css";
import { Logo } from "./Logo";
import { remonte } from "./remonte";
import { transitionCadre } from "./transition";

type Props = {
  menu: LienTexte[];
  rendezVous: LienTexte | null;
  /** Pages rattachées à une rubrique du menu sans être dans son adresse */
  rubriques: { debut: string; rubrique: string }[];
};

/** En-tête : transparent sur l'ouverture de l'accueil, rangé quand on descend, menu plein écran sur mobile. */
export function EnTete({ menu, rendezVous, rubriques }: Props) {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const [cache, setCache] = useState(false);
  const [enHaut, setEnHaut] = useState(true);
  const bouton = useRef<HTMLButtonElement>(null);
  const avant = useRef(0);

  // Nouvelle page : le menu se ferme et l'en-tête revient
  const [vu, setVu] = useState(chemin);
  if (vu !== chemin) {
    setVu(chemin);
    setOuvert(false);
    setCache(false);
    setEnHaut(true);
  }

  useEffect(() => {
    const suit = () => {
      const y = position();
      setEnHaut(y < 215);
      if (Math.abs(y - avant.current) <= 6) return;
      setCache(y > avant.current && y > 200);
      avant.current = y;
    };
    avant.current = position();
    const fin = suisDefilement(suit);
    // Page rouverte au milieu : on part de la bonne position
    const premier = requestAnimationFrame(suit);
    return () => {
      cancelAnimationFrame(premier);
      fin();
    };
  }, [chemin]);

  useEffect(() => {
    if (!ouvert) return;
    const auClavier = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", auClavier);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", auClavier);
    };
  }, [ouvert]);

  /** Lien vers la page en cours : on remonte en haut au lieu de la recharger. */
  const auClic = (href: string) => (e: { preventDefault: () => void }) => {
    if (href !== chemin) return;
    e.preventDefault();
    setOuvert(false);
    remonte();
  };

  const rubrique = rubriques.find((r) => chemin.startsWith(r.debut))?.rubrique;
  const etat = (href: string) => {
    if (href === chemin) return "page";
    return chemin.startsWith(`${href}/`) || href === rubrique ? "true" : undefined;
  };

  const classes = [
    styles.tete,
    chemin === "/" && enHaut && styles.sur,
    ouvert && styles.ouvert,
    cache && !ouvert && styles.cache,
  ];

  return (
    <header
      className={classes.filter(Boolean).join(" ")}
      style={transitionCadre("tete", chemin)}
      onFocus={() => setCache(false)}
    >
      <div className={styles.barre}>
        <Link className={styles.logo} href="/" aria-label="WebSteem, accueil" data-logo-tete="" onNavigate={auClic("/")}>
          <Logo />
        </Link>
        <button
          ref={bouton}
          type="button"
          className={styles.menu}
          aria-expanded={ouvert}
          aria-controls="menu-principal"
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
        <nav className={styles.nav} id="menu-principal" aria-label="Navigation principale">
          {menu.map(({ texte, href }) => (
            <Link key={href} className={styles.entree} href={href} aria-current={etat(href)} onNavigate={auClic(href)}>
              {texte}
            </Link>
          ))}
          {rendezVous && (
            <BoutonLien className={styles.action} href={rendezVous.href} onNavigate={auClic(rendezVous.href)}>
              {rendezVous.texte}
            </BoutonLien>
          )}
        </nav>
      </div>
    </header>
  );
}
