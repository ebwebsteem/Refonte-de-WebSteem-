"use client";

import Link from "next/link";
import type { Service } from "@/content/services";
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
  const service = services[actif];

  return (
    <section className={styles.services} data-services="">
      <div className={styles.epingle}>
        <div className={styles.large}>
          <h2>{titre}</h2>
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
            <h3>{service.titre}</h3>
            <p>{service.intro}</p>
            <dl>
              {service.points.map((point, rang) => (
                <div key={point.titre} className={rang > 1 ? styles.plus : undefined}>
                  <dt>{point.titre}</dt>
                  <dd>{point.texte}</dd>
                </div>
              ))}
              <div className={styles.plus}>
                <dt>Avec</dt>
                <dd>{service.avec}</dd>
              </div>
            </dl>
            <Lien href={`/services/${service.id}`}>Voir ce service</Lien>
          </div>
        </div>
      </div>
    </section>
  );
}
