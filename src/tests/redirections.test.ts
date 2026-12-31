import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { redirections as duSite } from "@/content/redirections";
import { nouvelleAdresse, type Redirection } from "@/lib/redirections";

const liste: Redirection[] = [
  ["/ancienne", "/nouvelle"],
  ["/catégorie", "/blog"],
  ["/projets/:suite*", "/portfolio"],
  ["/projets/sites/:suite*", "/offres"],
  ["/projets/vraac", "/portfolio/vraac"],
  ["/actualites/:suite*", "/blog/:suite*"],
];

describe("adresse trouvée", () => {
  test("une ancienne adresse mène à la nouvelle", () => {
    assert.equal(nouvelleAdresse("/ancienne", liste), "/nouvelle");
  });

  test("majuscules, accents codés, « / » de la fin et paramètres ne comptent pas", () => {
    for (const adresse of ["/Ancienne", "/ancienne/", "/ancienne?page=2", "/ancienne/#haut"]) {
      assert.equal(nouvelleAdresse(adresse, liste), "/nouvelle", adresse);
    }
    assert.equal(nouvelleAdresse("/cat%C3%A9gorie", liste), "/blog");
  });

  test("« /:suite* » prend l'adresse elle-même et tout ce qui la suit", () => {
    assert.equal(nouvelleAdresse("/projets", liste), "/portfolio");
    assert.equal(nouvelleAdresse("/projets/a/b", liste), "/portfolio");
    assert.equal(nouvelleAdresse("/projets-web", liste), undefined);
  });

  test("« /:suite* » se reporte dans la nouvelle adresse", () => {
    assert.equal(nouvelleAdresse("/actualites/mon-article", liste), "/blog/mon-article");
    assert.equal(nouvelleAdresse("/actualites", liste), "/blog");
  });

  test("l'adresse exacte passe d'abord, puis la plus longue", () => {
    assert.equal(nouvelleAdresse("/projets/vraac", liste), "/portfolio/vraac");
    assert.equal(nouvelleAdresse("/projets/sites/a", liste), "/offres");
  });
});

describe("aucune redirection", () => {
  test("une adresse inconnue ou mal codée n'en a pas", () => {
    assert.equal(nouvelleAdresse("/inconnue", liste), undefined);
    assert.equal(nouvelleAdresse("/%E0%A4%A", liste), undefined);
  });

  test("des redirections qui tournent en rond sont ignorées", () => {
    assert.equal(nouvelleAdresse("/a", [["/a", "/a"]]), undefined);
    assert.equal(nouvelleAdresse("/a", [["/a", "/b"], ["/b", "/a"]]), undefined);
    assert.equal(nouvelleAdresse("/a", [["/a", "/b"], ["/b", "/c"], ["/c", "/B/"]]), undefined);
  });
});

test("les redirections du site mènent toutes à une page, sans détour", () => {
  const toutes = Object.entries(duSite);
  for (const [ancienne, nouvelle] of toutes) {
    const adresse = ancienne.replace("/:suite*", "/essai");
    assert.equal(nouvelleAdresse(adresse, toutes), nouvelle, ancienne);
    assert.equal(nouvelleAdresse(nouvelle, toutes), undefined, `${nouvelle} est elle-même redirigée`);
  }
});
