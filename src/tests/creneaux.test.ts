import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import { aujourdhui, estOuvre, estProposable, joursDuMois, nomDuCreneau, premierMois } from "@/components/formulaires/creneau";
import { pageRendezVous } from "@/content/pages/rendez-vous";

const [heure] = pageRendezVous.calendrier.creneaux;

/** Les jours de semaine d'une année qui ne se choisissent pas. */
const feriesDeSemaine = (annee: number) =>
  Array.from({ length: 12 }, (_, mois) => joursDuMois(`${annee}-01-01`, mois))
    .flat()
    .filter((jour) => new Date(jour).getUTCDay() % 6 !== 0 && !estOuvre(jour, `${annee - 1}-12-31`));

describe("jours ouvrés", () => {
  test("le jour même et les jours passés sont fermés, le lendemain est ouvert", () => {
    assert.equal(estOuvre("2027-02-09", "2027-02-10"), false);
    assert.equal(estOuvre("2027-02-10", "2027-02-10"), false);
    assert.equal(estOuvre("2027-02-11", "2027-02-10"), true);
  });

  test("le samedi et le dimanche sont fermés", () => {
    assert.equal(estOuvre("2027-02-12", "2027-02-10"), true);
    assert.equal(estOuvre("2027-02-13", "2027-02-10"), false);
    assert.equal(estOuvre("2027-02-14", "2027-02-10"), false);
    assert.equal(estOuvre("2027-02-15", "2027-02-10"), true);
  });

  test("les jours fériés de 2027 sont fermés, et eux seuls", () => {
    assert.deepEqual(feriesDeSemaine(2027), [
      "2027-01-01", // Jour de l'an
      "2027-03-29", // Lundi de Pâques
      "2027-05-06", // Ascension
      "2027-05-17", // Lundi de Pentecôte
      "2027-07-14", // Fête nationale
      "2027-11-01", // Toussaint
      "2027-11-11", // Armistice
    ]);
  });

  test("les jours fériés de 2028 sont fermés, et eux seuls", () => {
    assert.deepEqual(feriesDeSemaine(2028), [
      "2028-04-17", // Lundi de Pâques
      "2028-05-01", // Fête du travail
      "2028-05-08", // Victoire de 1945
      "2028-05-25", // Ascension
      "2028-06-05", // Lundi de Pentecôte
      "2028-07-14", // Fête nationale
      "2028-08-15", // Assomption
      "2028-11-01", // Toussaint
      "2028-12-25", // Noël
    ]);
  });
});

describe("mois affichés", () => {
  test("un mois a tous ses jours, même en février et après décembre", () => {
    assert.equal(joursDuMois("2027-01-31", 1).length, 28);
    assert.equal(joursDuMois("2028-01-31", 1).length, 29);
    assert.equal(joursDuMois("2026-12-31", 1)[0], "2027-01-01");
    assert.equal(joursDuMois("2026-12-31", 1).at(-1), "2027-01-31");
  });

  test("un jour ordinaire, le calendrier s'ouvre sur le mois en cours", () => {
    assert.equal(premierMois("2027-02-10"), 0);
  });

  test("sans jour libre dans le mois, il s'ouvre sur le mois suivant", () => {
    assert.equal(premierMois("2026-12-31"), 1);
    assert.equal(premierMois("2027-04-30"), 1);
    // Vendredi : il ne reste qu'un samedi et un dimanche
    assert.equal(premierMois("2027-01-29"), 1);
  });

  test("un seul jour libre suffit à garder le mois en cours", () => {
    assert.equal(premierMois("2026-12-30"), 0);
    assert.equal(premierMois("2027-04-29"), 0);
  });
});

describe("créneau reçu par le serveur", () => {
  const nousSommesLe = (date: string) => mock.timers.enable({ apis: ["Date"], now: new Date(date) });
  afterEach(() => mock.timers.reset());

  test("la date est celle de Paris, pas celle du serveur", () => {
    nousSommesLe("2027-02-10T22:59:00Z");
    assert.equal(aujourdhui(), "2027-02-10");
    mock.timers.setTime(Date.parse("2027-02-10T23:00:00Z"));
    assert.equal(aujourdhui(), "2027-02-11");
  });

  test("un jour ouvré à une heure proposée est accepté", () => {
    nousSommesLe("2027-02-10T10:00:00Z");
    for (const proposee of pageRendezVous.calendrier.creneaux) {
      assert.equal(estProposable({ jour: "2027-02-11", heure: proposee }), true);
    }
  });

  test("une heure inventée est refusée", () => {
    nousSommesLe("2027-02-10T10:00:00Z");
    assert.equal(estProposable({ jour: "2027-02-11", heure: "3 h" }), false);
    assert.equal(estProposable({ jour: "2027-02-11", heure: "" }), false);
  });

  test("un jour fermé, faux ou hors du calendrier est refusé", () => {
    nousSommesLe("2027-02-10T10:00:00Z");
    for (const jour of ["2027-02-10", "2027-02-13", "2027-03-29", "2027-02-30", "2027-08-02", "demain", ""]) {
      assert.equal(estProposable({ jour, heure }), false, jour);
    }
  });

  test("le calendrier va jusqu'à la fin du dernier mois proposé", () => {
    nousSommesLe("2027-02-10T10:00:00Z");
    assert.equal(pageRendezVous.calendrier.mois, 6);
    assert.equal(estProposable({ jour: "2027-07-30", heure }), true);
  });
});

test("un créneau s'écrit en toutes lettres, sans couper l'heure", () => {
  assert.equal(nomDuCreneau({ jour: "2027-01-05", heure: "10 h 30" }), "Mardi 5 janvier à\u00a010\u00a0h\u00a030");
});
