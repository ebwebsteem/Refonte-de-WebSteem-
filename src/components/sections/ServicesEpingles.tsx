"use client";

import Link from "next/link";
import type { Service } from "@/types/contenus";
import { useParcours } from "../animations/Parcours";
import { Fleche } from "../ui/Fleche";
import { Lien } from "../ui/Lien";
import plaque from "../ui/plaque.module.css";
import styles from "./ServicesEpingles.module.css";

export type ServiceEpingle = Pick<Service, "id" | "nomCourt" | "titre" | "intro" | "points"> & {
  /** Noms des personnes qui s'en occupent */
  avec: string;
};

type Props = { titre: string; services: ServiceEpingle[] };

/**
 * Les services, épinglés à l'écran : ils passent un à un au défilement, ou au
 * survol et au clavier. Le service mis en avant est choisi par le Parcours.
 */
export function ServicesEpingles({ titre, services }: Props) {
  const { actif, vise } = useParcours();
  const choisi = services[Math.min(actif, services.length - 1)];
  if (!choisi) return null;

  return (
    <section className={styles.services} data-services="">
      <div className={styles.epingle}>
        <div className={styles.large}>
          {titre && <h2>{titre}</h2>}
          <ul>
            {services.map(({ id, nomCourt }, rang) => (
              <li key={id}>
                <Link
                  className={`${plaque.plaque} ${styles.nom}`}
                  href={`/services/${id}`}
                  data-service=""
                  aria-current={rang === actif ? "true" : undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && vise(rang)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && vise(-1)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && vise(rang)}
                  onBlur={() => vise(-1)}
                >
                  <Fleche />
                  <strong>{nomCourt}</strong>
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.fiche}>
            <Fiche service={choisi} />
          </div>
          {/* Les autres fiches sont dans la page, masquées : on peut les lire sans JavaScript */}
          {services.map(
            (service) =>
              service !== choisi && (
                <div key={service.id} className={`${styles.fiche} ${styles.autre}`}>
                  <Fiche service={service} />
                </div>
              ),
          )}
        </div>
      </div>
    </section>
  );
}

function Fiche({ service: { id, titre, intro, points, avec } }: { service: ServiceEpingle }) {
  return (
    <>
      <h3>{titre}</h3>
      {intro && <p>{intro}</p>}
      <dl>
        {points.map((point, rang) => (
          <div key={point.titre} className={rang > 1 ? styles.plus : undefined}>
            <dt>{point.titre}</dt>
            {point.texte && <dd>{point.texte}</dd>}
          </div>
        ))}
        {avec && (
          <div className={styles.plus}>
            <dt>Avec</dt>
            <dd>{avec}</dd>
          </div>
        )}
      </dl>
      <Lien href={`/services/${id}`}>Voir ce service</Lien>
    </>
  );
}
