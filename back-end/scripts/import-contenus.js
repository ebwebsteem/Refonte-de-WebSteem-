/**
 * Import des contenus du site (dossier src/content) dans Strapi.
 *
 * Utilisation (depuis le dossier back-end, Strapi ARRÊTÉ, avec Node 22) :
 *   npm run import:contenus
 *
 * ──────────────────────────────────────────────────────────────────────
 * CE QUE FAIT LE SCRIPT
 * ──────────────────────────────────────────────────────────────────────
 * 1. Lit les fichiers de src/content et les images de public/.
 * 2. Démarre Strapi « en interne » (sans serveur HTTP) et écrit directement
 *    dans sa base. Pas besoin de compte admin ni de token d'API.
 * 3. Crée et publie les fiches, avec leurs images, leurs relations et leur ordre.
 * 4. Pose les libellés et les aides en français (voir libelles.js).
 *
 * On peut relancer le script sans risque : une fiche qui existe déjà est
 * laissée telle quelle. Le script note aussi ce qu'il a créé : une fiche
 * renommée ou supprimée depuis n'est pas recréée. Seule exception : un champ
 * ajouté à Strapi depuis (voir « completer ») est rempli une fois, s'il est vide.
 *
 * Les articles du blog ont leur propre script : npm run import:wordpress
 * ──────────────────────────────────────────────────────────────────────
 */
const fs = require("node:fs");
const path = require("node:path");
const { createStrapi, compileStrapi } = require("@strapi/strapi");
const ts = require("typescript");
const poserLibelles = require("./libelles");

const SITE = path.join(__dirname, "..", "..");

/* ------------------------------------------------------------------ */
/* Lecture de src/content                                              */
/* ------------------------------------------------------------------ */

/** Les contenus sont en TypeScript : on les traduit en JavaScript à la lecture. */
require.extensions[".ts"] = (module, fichier) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fichier, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  module._compile(outputText, fichier);
};

const lire = (nom) => require(path.join(SITE, "src", "content", `${nom}.ts`));

const { accueil, paroles } = lire("accueil");
const { avis } = lire("avis");
const { logosClients } = lire("clients");
const { equipe, partenaires } = lire("equipe");
const { questions } = lire("faq");
const { cgv } = lire("legales/cgv");
const { mentionsLegales } = lire("legales/mentions-legales");
const { confidentialite } = lire("legales/politique-de-confidentialite");
const { offres } = lire("offres");
const { pageBlog } = lire("pages/blog");
const { prochain } = lire("pages/commun");
const { pageContact } = lire("pages/contact");
const { pageEngagements } = lire("pages/engagements");
const { pageEquipe } = lire("pages/equipe");
const { pageFaq } = lire("pages/faq");
const { pageOffre } = lire("pages/offre");
const { pagePlan } = lire("pages/plan");
const { pageProjet } = lire("pages/projet");
const { pageProjets } = lire("pages/projets");
const { pageReferences } = lire("pages/references");
const { pageRendezVous } = lire("pages/rendez-vous");
const { pageService } = lire("pages/service");
const { pageServices } = lire("pages/services");
const { groupesPartenaires } = lire("partenaires");
const { pied } = lire("pied");
const { projets } = lire("projets");
const { redirections } = lire("redirections");
const { accesIa, reglagesSeo } = lire("seo");
const { services } = lire("services");
const { reseauxSociaux, site } = lire("site");
const { video } = lire("video");

/** « /services/seo » → « seo » */
const fin = (adresse) => adresse.split("/").pop();

/** Les textes alternatifs : dans Strapi, ils appartiennent à l'image. */
const IMAGE_PARTAGE = "/images/partage.png";
const alternatifs = new Map([
  [IMAGE_PARTAGE, site.titre],
  ...logosClients.map(({ image, nom }) => [image, nom]),
  ...groupesPartenaires.flatMap(({ logos }) => logos).map(({ image, nom }) => [image, nom]),
  ...[...equipe, ...partenaires].map(({ photo, nom }) => [photo, nom]),
  ...projets.map(({ image, nom }) => [image, nom]),
  ...projets.flatMap((projet) => pageProjet(projet).captures ?? []).map(({ src, alt }) => [src, alt]),
  [paroles.photo.src, paroles.photo.alt],
]);

/* ------------------------------------------------------------------ */
/* Écriture dans Strapi                                                */
/* ------------------------------------------------------------------ */

const TYPES_IMAGES = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg" };

async function importer(strapi) {
  const carnet = strapi.store({ type: "script", name: "import_contenus", key: "fiches" });
  /** Ce que les imports précédents ont créé ou trouvé : clé de la fiche → documentId */
  const connues = (await carnet.get()) ?? {};
  const carnetChamps = strapi.store({ type: "script", name: "import_contenus", key: "champs" });
  /** Les champs déjà passés par « completer » : on n'y revient pas */
  const passes = new Set((await carnetChamps.get()) ?? []);
  const bilan = {};

  const compter = (type, resultat) => {
    bilan[type] ??= { créées: 0, ignorées: 0 };
    bilan[type][resultat] = (bilan[type][resultat] ?? 0) + 1;
  };

  /** Envoie une image de public/ dans la médiathèque, sauf si elle y est déjà. Renvoie son identifiant. */
  async function image(chemin) {
    const name = path.basename(chemin);
    const existante = await strapi.db.query("plugin::upload.file").findOne({ where: { name } });
    if (existante) return existante.id;

    const filepath = path.join(SITE, "public", chemin);
    const [fichier] = await strapi
      .plugin("upload")
      .service("upload")
      .upload({
        data: { fileInfo: { name, alternativeText: alternatifs.get(chemin) ?? "", caption: "" } },
        files: {
          filepath,
          originalFilename: name,
          originalFileName: name,
          mimetype: TYPES_IMAGES[path.extname(name)],
          size: fs.statSync(filepath).size,
        },
      });
    compter("images", "créées");
    return fichier.id;
  }

  /** Une à une et dans l'ordre : deux envois de la même image en même temps feraient un doublon. */
  async function images(chemins) {
    const ids = [];
    for (const chemin of chemins) ids.push(await image(chemin));
    return ids;
  }

  async function creer(documents, champs) {
    // Pour un composant « undefined », Strapi enregistrerait un bloc vide : on retire ces champs
    const data = Object.fromEntries(Object.entries(champs).filter(([, valeur]) => valeur !== undefined));
    const { documentId } = await documents.create({ data, status: "published" });
    return documentId;
  }

  /**
   * Crée et publie une fiche si elle n'existe pas. `reperes` permet de la
   * reconnaître (rien pour une page unique), `remplir` donne ses champs.
   * Renvoie son documentId, ou undefined si elle a été supprimée depuis.
   */
  async function fiche(type, reperes, remplir) {
    const documents = strapi.documents(`api::${type}.${type}`);
    const cle = [type, ...Object.values(reperes)].join(" ");
    const existante = connues[cle] ?? (await documents.findFirst({ filters: reperes }))?.documentId;
    compter(type, existante ? "ignorées" : "créées");
    const documentId = existante ?? (await creer(documents, { ...reperes, ...(await remplir()) }));
    if (!connues[cle]) {
      connues[cle] = documentId;
      await carnet.set({ value: connues });
    }
    return (await documents.findOne({ documentId }))?.documentId;
  }

  /** Crée une fiche par élément. Renvoie ses documentId, retrouvés par le repère donné. */
  async function fiches(type, liste, repere, remplir) {
    const ids = new Map();
    for (const [rang, element] of liste.entries()) {
      const [champ, valeur] = repere(element);
      ids.set(valeur, await fiche(type, { [champ]: valeur }, () => remplir(element, rang + 1)));
    }
    return (...valeurs) => valeurs.map((valeur) => ids.get(valeur)).filter(Boolean);
  }

  /**
   * Remplit un champ ajouté à Strapi après le premier import, dans le brouillon et
   * dans la version en ligne. Une seule fois : une valeur effacée à la main ne
   * revient pas. L'écriture directe ne publie rien et ne change pas la date de
   * modification : une fiche en cours de correction le reste.
   */
  async function completer(type, documentId, champ, valeur) {
    const cle = `${type} ${documentId} ${champ}`;
    if (!documentId || !valeur || passes.has(cle)) return;
    const uid = `api::${type}.${type}`;
    const versions = await strapi.db.query(uid).findMany({ where: { documentId } });
    if (versions.every((version) => !version[champ])) {
      await strapi.db.queryBuilder(uid).where({ documentId }).update({ [champ]: valeur }).execute();
      compter(type, "champs remplis");
    }
    passes.add(cle);
    await carnetChamps.set({ value: [...passes] });
  }

  const lien = ({ texte, href }) => ({ texte, adresse: href });

  /** Réglages de référencement d'une page. Rien de saisi : le composant reste vide et le site calcule. */
  async function seo(adresse, calcule = {}) {
    const { shareImage, ...reglages } = { ...calcule, ...reglagesSeo[adresse] };
    if (shareImage) reglages.shareImage = await image(shareImage);
    return Object.keys(reglages).length ? reglages : undefined;
  }

  /* ---------------------------- Collections ---------------------------- */

  const lesPrestations = await fiches(
    "prestation",
    pageProjets.filtres,
    (nom) => ["nom", nom],
    (nom, ordre) => ({ ordre }),
  );

  const lesProjets = await fiches(
    "projet",
    projets,
    ({ id }) => ["slug", id],
    async (projet, ordre) => {
      const { presentation, captures, suivi } = pageProjet(projet);
      // Le site ajoute lui-même les lignes « Prestations » et « Site » à la fiche
      const ligne = (nom) => presentation.faits.find((fait) => fait.nom === nom);
      const adresseDuSite = ligne("Site");
      return {
        nom: projet.nom,
        resume: projet.fait,
        image: await image(projet.image),
        photoSurFondBlanc: Boolean(projet.fondu),
        prestations: lesPrestations(...projet.categories),
        titre: presentation.titre,
        intro: presentation.intro,
        faits: presentation.faits
          .filter((fait) => fait !== adresseDuSite && fait !== ligne("Prestations"))
          .map(({ nom, valeur, href }) => ({ nom, valeur, adresse: href })),
        masquerPrestations: !ligne("Prestations"),
        site: adresseDuSite && { texte: adresseDuSite.valeur, adresse: adresseDuSite.href },
        captures: await images((captures ?? []).map(({ src }) => src)),
        suiviTitre: suivi?.titre,
        suiviTexte: suivi?.texte,
        suiviPoints: suivi?.points.join("\n"),
        ordre,
        seo: await seo(`/portfolio/${projet.id}`),
      };
    },
  );

  const personne = (groupe) => async (membre, ordre) => ({
    poste: membre.role,
    photo: await image(membre.photo),
    linkedin: membre.linkedin,
    bio: membre.presentation,
    groupe,
    ordre,
  });
  const lAgence = await fiches("team-member", equipe, ({ nom }) => ["nom", nom], personne("equipe"));
  const lesPartenaires = await fiches("team-member", partenaires, ({ nom }) => ["nom", nom], personne("partenaire"));
  for (const { nom, linkedin, presentation } of [...equipe, ...partenaires]) {
    const [documentId] = [...lAgence(nom), ...lesPartenaires(nom)];
    await completer("team-member", documentId, "linkedin", linkedin);
    await completer("team-member", documentId, "bio", presentation);
  }
  const nomDe = (id) => [...equipe, ...partenaires].find((membre) => membre.id === id).nom;

  const lesServices = await fiches(
    "service",
    services,
    ({ id }) => ["slug", id],
    async (service, ordre) => ({
      nom: service.nom,
      nomCourt: service.nomCourt,
      titre: service.titre,
      descriptionCourte: service.resume,
      intro: service.intro,
      points: service.points,
      equipe: service.equipe.map(nomDe).flatMap((nom) => [...lAgence(nom), ...lesPartenaires(nom)]),
      projets: lesProjets(...service.projets),
      image: await image(service.image),
      ordre,
      seo: await seo(`/services/${service.id}`),
    }),
  );

  const lesOffres = await fiches(
    "offre",
    offres,
    ({ id }) => ["slug", id],
    async (offre, ordre) => ({
      nom: offre.nom,
      titre: offre.titre,
      intro: offre.intro,
      points: offre.points,
      site: offre.site && lien(offre.site),
      annonceLien: offre.lien?.intro,
      lien: offre.lien && lien(offre.lien),
      ordre,
      seo: await seo(`/offres/${offre.id}`),
    }),
  );

  await fiches(
    "avis-client",
    avis,
    ({ nom }) => ["nom", nom],
    async ({ role, texte, logo, projet }, ordre) => ({
      role,
      texte,
      logo: await image(logo),
      projet: projet && lesProjets(projet)[0],
      ordre,
    }),
  );

  const lesLogos = await fiches(
    "logo-client",
    logosClients,
    ({ nom }) => ["nom", nom],
    async (logo, ordre) => ({ image: await image(logo.image), ordre }),
  );

  await fiches(
    "question-frequente",
    questions,
    ({ question }) => ["question", question],
    ({ reponse }, ordre) => ({ reponse, ordre }),
  );

  await fiches(
    "page",
    [
      { adresse: "/portfolio", page: pageProjets },
      {
        adresse: "/references",
        page: pageReferences,
        titreSection: pageReferences.avis.titre,
        encadre: pageReferences.fin,
      },
      { adresse: "/blog", page: pageBlog },
      { adresse: "/faq", page: pageFaq, encadre: pageFaq.aide },
      {
        adresse: "/contact",
        page: pageContact,
        encadre: { ...pageContact.coordonnees, texte: pageContact.coordonnees.bureaux.join("\n") },
      },
      { adresse: "/rendez-vous", page: pageRendezVous },
      { adresse: "/plan-du-site", page: { titre: pagePlan.nom, ...pagePlan } },
    ],
    ({ adresse }) => ["adresse", adresse],
    async ({ adresse, page, titreSection, encadre }) => ({
      nom: page.nom,
      titre: page.titre,
      intro: page.intro,
      titreSection,
      encadre: encadre && { titre: encadre.titre, texte: encadre.texte, lien: lien(encadre.lien) },
      seo: await seo(adresse, page.description && { metaDescription: page.description }),
    }),
  );

  await fiches(
    "page-legale",
    [mentionsLegales, cgv, confidentialite],
    ({ adresse }) => ["adresse", adresse],
    async ({ nom, adresse, misAJour, texte }) => ({ nom, misAJour, texte, seo: await seo(adresse) }),
  );

  await fiches(
    "redirection",
    Object.entries(redirections),
    ([ancienne]) => ["ancienneAdresse", ancienne],
    ([, nouvelleAdresse]) => ({ nouvelleAdresse }),
  );

  /* --------------------------- Pages uniques --------------------------- */

  await fiche("accueil", {}, async () => {
    const { ouverture, capCroissance, blog, final } = accueil;
    return {
      ouverture: {
        titre: ouverture.titre,
        intro: ouverture.intro,
        texteLien: ouverture.lien.texte,
        photo: await image(ouverture.photo),
        ecrans: await images(ouverture.ecrans),
        recitTitre: ouverture.recit.titre,
        recitTexte: ouverture.recit.texte,
        recitLien: ouverture.recit.action.texte,
      },
      logos: { logos: lesLogos(...accueil.logos.map(({ nom }) => nom)) },
      services: { titre: accueil.services.titre },
      projets: {
        titre: accueil.projets.titre,
        projets: lesProjets(...accueil.projets.choix.map(({ projet }) => projet.id)),
      },
      equipe: {
        titre: accueil.equipe.titre,
        titreAgence: accueil.equipe.agence,
        titrePartenaires: accueil.equipe.partenaires,
        texteLien: accueil.equipe.lien.texte,
      },
      avis: { titre: paroles.titre, photo: await image(paroles.photo.src) },
      capCroissance: {
        titre: capCroissance.titre,
        texte: capCroissance.texte,
        offre: lesOffres(fin(capCroissance.lien.href))[0],
        texteLien: capCroissance.lien.texte,
      },
      blog: { titre: blog.titre, texteLien: blog.lien.texte },
      fin: { titre: final.titre, texte: final.texte },
      seo: await seo("/"),
    };
  });

  await fiche("page-services", {}, async () => {
    const service = pageService(services[0]);
    const offre = pageOffre(offres[0]);
    const familles = [];
    for (const famille of pageServices.familles) {
      familles.push({
        titre: famille.titre,
        texte: famille.texte,
        image: await image(famille.image),
        services: lesServices(...famille.services.map(({ href }) => fin(href))),
      });
    }
    return {
      nom: pageServices.nom,
      titre: pageServices.titre,
      intro: pageServices.intro,
      familles,
      titreOffres: pageServices.offres.titre,
      titresService: {
        titrePoints: service.points.titre,
        titreEquipe: service.equipe.titre,
        titreProjets: service.projets.titre,
        titreFin: service.fin.titre,
      },
      titresOffre: { titrePoints: offre.points.titre, titreFin: offre.fin.titre },
      seo: await seo("/services"),
    };
  });

  await fiche("page-equipe", {}, async () => ({
    nom: pageEquipe.nom,
    titre: pageEquipe.titre,
    intro: pageEquipe.intro,
    gerantTexte: pageEquipe.gerant.texte,
    gerantNote: pageEquipe.gerant.note,
    gerantBouton: pageEquipe.gerant.lien.texte,
    gerantVideo: pageEquipe.gerant.film,
    titreEquipe: pageEquipe.equipe.titre,
    titrePartenaires: pageEquipe.partenaires.titre,
    seo: await seo("/equipe"),
  }));

  await fiche("page-engagements", {}, async () => ({
    nom: pageEngagements.nom,
    titre: pageEngagements.titre,
    intro: pageEngagements.intro,
    raisonTitre: pageEngagements.raison.surtitre,
    raisonTexte: pageEngagements.raison.texte,
    listeTitre: pageEngagements.liste.titre,
    listeImage: await image(pageEngagements.liste.image),
    points: pageEngagements.liste.points,
    seo: await seo("/engagements-rse"),
  }));

  await fiche("pied-de-page", {}, async () => {
    const groupes = [];
    for (const { titre, logos, note } of groupesPartenaires) {
      const lesImages = await images(logos.map((logo) => logo.image));
      groupes.push({
        titre,
        logos: logos.map(({ nom, href, affichage }, rang) => ({
          nom,
          adresse: href,
          image: lesImages[rang],
          hauteur: affichage,
        })),
        noteTitre: note?.titre,
        noteTexte: note?.texte,
      });
    }
    return {
      presentation: pied.presentation,
      question: pied.question,
      texteContact: pied.contact.texte,
      coordonneesTitre: pied.coordonnees.titre,
      coordonneesTexte: pied.coordonnees.bureaux,
      reseauxTitre: pied.reseaux,
      partenaires: groupes,
    };
  });

  await fiche("reglages", {}, async () => ({
    titre: site.titre,
    description: site.description,
    email: site.email,
    telephone: site.telephone.texte,
    bureaux: site.bureaux,
    tva: site.tva,
    anneeCreation: site.depuis,
    ...Object.fromEntries(reseauxSociaux.map(({ id, href }) => [id, href])),
    video: {
      youtube: video.youtube,
      titre: video.titre,
      miseEnLigne: video.miseEnLigne,
      minutes: video.minutes,
      image: await image(video.vignette.image),
      texteBouton: video.vignette.action,
      texteBoutonCourt: video.vignette.actionCourte,
    },
    imagePartage: await image(IMAGE_PARTAGE),
    iaRecherche: accesIa.recherche,
    iaEntrainement: accesIa.entrainement,
    finTexte: prochain.texte,
    finLien: prochain.lien.texte,
  }));

  return bilan;
}

async function main() {
  const strapi = await createStrapi(await compileStrapi()).load();
  strapi.log.level = "error";

  try {
    const bilan = await importer(strapi);
    const libelles = await poserLibelles(strapi);
    console.table(bilan);
    console.log(`${libelles} champs ont reçu leur libellé et leur aide.`);
    console.log("Import terminé. Lance `npm run develop` puis ouvre http://localhost:1337/admin");
  } finally {
    await strapi.destroy();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
