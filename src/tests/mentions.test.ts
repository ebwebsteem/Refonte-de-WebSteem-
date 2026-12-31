import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { sansMentions } from "@/lib/strapi/mentions";

const texte = (text: string) => ({ type: "text", text });
const paragraphe = (...textes: string[]) => ({ type: "paragraph", children: textes.map(texte) });
const titre = (level: number, text: string) => ({ type: "heading", level, children: [texte(text)] });

describe("[À FOURNIR]", () => {
  test("le champ devient vide", () => {
    assert.equal(sansMentions("[À FOURNIR]"), "");
    assert.equal(sansMentions("Photo : [À FOURNIR : le nom du photographe]"), "");
  });

  test("dans un long texte, toute la ligne disparaît et les autres restent", () => {
    assert.equal(sansMentions("Avant\n- Image : [À FOURNIR]\nAprès"), "Avant\nAprès");
  });

  test("la précision peut tenir sur plusieurs lignes", () => {
    assert.equal(sansMentions("Avant\n[À FOURNIR : le nom\ndu photographe]\nAprès"), "Avant\nAprès");
  });

  test("les accents et les majuscules sont facultatifs", () => {
    for (const mention of ["[A FOURNIR]", "[à fournir]", "[ À  fournir ]", "[A\u0300 FOURNIR]"]) {
      assert.equal(sansMentions(mention), "", mention);
    }
  });
});

describe("[À CONFIRMER] et [À COMPLÉTER]", () => {
  test("seuls les crochets disparaissent, sans laisser de double espace", () => {
    assert.equal(sansMentions("Ouvert [À CONFIRMER] le lundi."), "Ouvert le lundi.");
    assert.equal(sansMentions("Ouvert le lundi [À COMPLÉTER : les heures]."), "Ouvert le lundi.");
    assert.equal(sansMentions("Ouvert le lundi [a completer]"), "Ouvert le lundi");
  });

  test("une ligne où il ne reste rien disparaît aussi", () => {
    assert.equal(sansMentions("Avant\n- [À CONFIRMER]\nAprès"), "Avant\nAprès");
  });
});

describe("ce qui ne change pas", () => {
  test("un texte sans mention, avec ses espaces et ses crochets", () => {
    for (const intact of [" Deux  espaces ", "Voir [1]", "Un devis à fournir", "", "[À propos](/a-propos)"]) {
      assert.equal(sansMentions(intact), intact);
    }
  });

  test("un lien dont le texte commence par les mêmes mots", () => {
    const lien = "[À compléter en ligne](/contact)";
    assert.equal(sansMentions(lien), lien);
  });

  test("les nombres, les cases et les champs vides", () => {
    const fiche = { ordre: 3, visible: false, photo: null, titre: "Vraac" };
    assert.deepEqual(sansMentions(fiche), fiche);
  });
});

describe("fiches et listes", () => {
  test("les mentions partent à tous les niveaux", () => {
    assert.deepEqual(sansMentions({ titre: "Offre", points: [{ titre: "Rapport", texte: "[À FOURNIR]" }] }), {
      titre: "Offre",
      points: [{ titre: "Rapport", texte: "" }],
    });
  });

  test("dans une liste de textes, celui qui devient vide s'en va", () => {
    assert.deepEqual(sansMentions(["Un", "[À FOURNIR]", "Trois"]), ["Un", "Trois"]);
  });
});

describe("article en blocs", () => {
  test("une mention en plusieurs morceaux est reconnue", () => {
    assert.deepEqual(sansMentions([paragraphe("Bonjour [À CON", "FIRMER]"), paragraphe("Fin")]), [
      paragraphe("Bonjour", ""),
      paragraphe("Fin"),
    ]);
  });

  test("un bloc vidé disparaît avec le titre qui n'annonçait que lui", () => {
    assert.deepEqual(
      sansMentions([titre(2, "Garder"), paragraphe("Texte"), titre(2, "Retirer"), paragraphe("[À FOURNIR]")]),
      [titre(2, "Garder"), paragraphe("Texte")],
    );
  });

  test("un titre reste s'il annonce encore quelque chose", () => {
    const blocs = [titre(2, "Garder"), paragraphe("[À FOURNIR]"), paragraphe("Texte")];
    assert.deepEqual(sansMentions(blocs), [blocs[0], blocs[2]]);
  });
});
