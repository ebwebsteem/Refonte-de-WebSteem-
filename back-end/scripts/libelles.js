/**
 * Libellés et aides affichés dans les formulaires de Strapi.
 *
 * Posés par import-contenus.js, une seule fois par champ : ce qui a été changé
 * à la main dans Strapi (« Configurer la vue ») n'est jamais remplacé.
 * Pour changer une aide déjà posée : écrire la nouvelle ici, et ajouter
 * l'ancienne à ANCIENNES_AIDES.
 *
 * Pour chaque type ou composant : champ → [libellé, aide]. Un bloc (composant)
 * n'a pas d'aide : Strapi ne l'affiche pas. Elle est sous les champs du bloc.
 */

const ORDRE = ["Ordre", "1 pour le premier, 2 pour le suivant, etc."];
const POINTS = ["Points"];
const TITRE = ["Titre", "Le grand titre en haut de la page."];
const INTRO = ["Introduction", "Une ou deux phrases sous le titre."];
const NOM_PAGE = ["Nom de la page", "Affiché dans l’onglet du navigateur et dans les résultats de Google."];
const ADRESSE_WEB = "Adresse complète, avec https://";
const SEO = ["Référencement (facultatif)"];
const SLUG = [
  "Fin de l’adresse de la page",
  "Ne la changez pas sans raison : les liens existants vers cette page seraient cassés. Si vous la changez, ajoutez une fiche dans « Technique : redirections », de l’ancienne adresse vers la nouvelle.",
];
const ADRESSE_PAGE = [
  "Adresse de la page",
  "À ne pas modifier : elle relie ces textes à une page qui existe déjà. Ajouter une fiche ne crée pas de page sur le site.",
];

const LIBELLES = {
  /* ------------------------------ Collections ------------------------------ */

  "api::article.article": {
    titre: ["Titre", "Le titre de l’article."],
    slug: SLUG,
    contenu: ["Texte", "Tout l’article s’écrit ici : titres, paragraphes, listes, images."],
    image: ["Image", "Affichée dans la liste du blog et en haut de l’article."],
    datePublication: ["Date de publication", "Celle qui est affichée. Elle sert aussi à trier les articles."],
    tempsLecture: ["Temps de lecture", "En minutes. Facultatif."],
    seo: SEO,
    categorie: ["Catégorie", "Une seule par article."],
    auteur: ["Auteur", "La personne qui signe l’article."],
  },
  "api::category.category": {
    nom: ["Nom", "Le nom de la catégorie, affiché sur le blog."],
    slug: SLUG,
    articles: ["Articles", "Les articles de cette catégorie."],
  },
  "api::prestation.prestation": {
    nom: ["Nom", "Sert de filtre sur la page Projets, et s’affiche dans la fiche des projets."],
    ordre: ORDRE,
  },
  "api::projet.projet": {
    nom: ["Nom du projet", "En général, le nom du client."],
    slug: SLUG,
    resume: ["Résumé", "Ce qui a été fait, en une ligne. Exemple : Refonte de la boutique en ligne."],
    image: ["Photo principale", "Affichée dans la liste des projets et en haut de la page du projet."],
    photoSurFondBlanc: [
      "Photo sur fond blanc",
      "À activer si le fond de la photo est blanc : elle est alors montrée en entier, fondue dans le décor.",
    ],
    prestations: ["Prestations", "Ce que l’agence a fait pour ce projet."],
    titre: ["Titre de la page", "Une phrase qui raconte le projet."],
    intro: ["Le besoin", "Qui est le client, et ce qu’il cherchait."],
    faits: ["Lignes de la fiche"],
    masquerPrestations: ["Cacher les prestations", "Le site ajoute les prestations à la fiche. À activer pour ne pas les montrer."],
    site: ["Site du client"],
    captures: ["Captures d’écran", "Facultatif. Leur description se remplit dans la médiathèque (texte alternatif)."],
    suiviTitre: ["Titre du suivi", "Le titre de la partie qui raconte ce qui a été fait."],
    suiviTexte: ["Texte du suivi", "Deux ou trois phrases."],
    suiviPoints: ["Détail du suivi", "Une ligne par point."],
    ordre: ORDRE,
    seo: SEO,
  },
  "api::offre.offre": {
    nom: ["Nom de l’offre", "Affiché dans la liste des offres et dans l’onglet du navigateur."],
    slug: SLUG,
    titre: TITRE,
    intro: ["Introduction", "Affichée sous le titre, et dans la liste des offres de la page Services."],
    points: POINTS,
    site: ["Bouton vers le site de l’offre (facultatif)"],
    annonceLien: ["Texte avant le lien", "Facultatif. Exemple : Le détail et les exceptions."],
    lien: ["Lien pour en savoir plus (facultatif)"],
    ordre: ["Ordre", "1 pour la première. Les deux premières offres sont mises en avant sur la page Services."],
    seo: SEO,
  },
  "api::question-frequente.question-frequente": {
    question: ["Question", "Comme un client la poserait."],
    reponse: ["Réponse", "Courte et directe."],
    ordre: ORDRE,
  },
  "api::page.page": {
    nom: NOM_PAGE,
    adresse: ADRESSE_PAGE,
    titre: TITRE,
    intro: INTRO,
    titreSection: ["Titre de la liste", "Facultatif. Le titre au-dessus des avis, sur la page Références."],
    encadre: ["Encadré (facultatif)"],
    seo: SEO,
  },
  "api::page-legale.page-legale": {
    nom: ["Nom de la page", "Le titre de la page."],
    adresse: ADRESSE_PAGE,
    misAJour: ["Mise à jour le", "À changer à chaque modification du texte."],
    texte: [
      "Texte",
      "« ## » ouvre une partie, « - » une ligne de liste, [texte](adresse) fait un lien. Une ligne vide sépare deux paragraphes. Les autres mises en forme (gras, image…) ne s’affichent pas.",
    ],
    seo: SEO,
  },
  "api::demande.demande": {
    createdAt: ["Reçue le"],
    statut: [
      "Statut",
      "« À traiter » devient « En cours » quand votre réponse part. Mettez « Terminée » vous-même.",
    ],
    origine: ["Origine"],
    jour: ["Créneau proposé"],
    heure: ["Heure proposée"],
    prenom: ["Prénom"],
    nom: ["Nom"],
    email: ["E-mail"],
    telephone: ["Téléphone"],
    entreprise: ["Entreprise"],
    fonction: ["Fonction"],
    besoin: ["Besoin"],
    budget: ["Budget"],
    delai: ["Délai"],
    message: ["Message"],
    reponse: [
      "Votre réponse",
      "Si le visiteur répond à son tour, son message arrive dans la messagerie, pas ici.",
    ],
    reponseEnvoyeeLe: ["Réponse envoyée le"],
    notes: ["Notes internes", "Jamais envoyées au visiteur."],
  },
  "api::redirection.redirection": {
    ancienneAdresse: [
      "Ancienne adresse",
      "Elle commence par /. Exemple : /contact-agence-web. « /:suite* » à la fin reprend tout ce qui suit.",
    ],
    nouvelleAdresse: ["Nouvelle adresse", "La page où envoyer le visiteur. Exemple : /contact"],
  },
  "api::service.service": {
    nom: ["Nom complet", "Exemple : Référencement naturel (SEO)."],
    nomCourt: ["Nom court", "Pour les grandes listes. Exemple : Référencement."],
    titre: TITRE,
    slug: SLUG,
    descriptionCourte: ["Précision", "Affichée sous le nom, dans la liste des services."],
    intro: INTRO,
    points: POINTS,
    equipe: ["Avec qui", "Les personnes montrées sur la page, dans cet ordre."],
    projets: ["Projets montrés", "Facultatif. Dans cet ordre."],
    image: ["Photo", "La grande photo de la page."],
    ordre: ORDRE,
    seo: SEO,
  },
  "api::avis-client.avis-client": {
    nom: ["Nom", "La personne qui donne son avis."],
    role: ["Fonction", "Exemple : Gérante de la société Nicollet."],
    texte: ["Avis", "Le texte complet, sans guillemets."],
    logo: ["Logo ou photo", "Le logo de l’entreprise, ou la photo de la personne."],
    projet: ["Projet lié", "Facultatif. L’avis s’affiche alors aussi sur la page de ce projet."],
    ordre: ["Ordre", "1 pour le premier. Les quatre premiers avis s’affichent sur l’accueil."],
  },
  "api::logo-client.logo-client": {
    nom: ["Nom du client", "Lu à voix haute aux personnes qui ne voient pas le logo."],
    image: ["Logo", "De préférence sur fond transparent."],
    ordre: ORDRE,
  },
  "api::team-member.team-member": {
    nom: ["Prénom et nom", "Dans cet ordre."],
    poste: ["Métier", "Exemple : Développeur web."],
    photo: ["Portrait", "Une photo carrée, ou qui supporte d’être recadrée au carré."],
    linkedin: ["Profil LinkedIn", `${ADRESSE_WEB}. Vide : le logo n’apparaît pas.`],
    bio: ["Présentation", "Affichée sous ses articles."],
    articles: ["Articles", "Les articles du blog que cette personne signe."],
    groupe: ["Groupe", "« equipe » pour l’agence, « partenaire » pour les autres."],
    ordre: ["Ordre", "1 pour la première personne de son groupe."],
  },

  /* ------------------------------ Pages uniques ------------------------------ */

  "api::accueil.accueil": {
    ouverture: ["Ouverture"],
    logos: ["Bande de logos"],
    services: ["Services"],
    projets: ["Projets choisis"],
    equipe: ["Équipe"],
    avis: ["Avis"],
    capCroissance: ["Cap Croissance"],
    blog: ["Blog"],
    fin: ["Fin de page"],
    seo: SEO,
  },
  "api::page-services.page-services": {
    nom: NOM_PAGE,
    titre: TITRE,
    intro: INTRO,
    familles: ["Familles de services"],
    titreOffres: ["Titre des offres", "Le titre au-dessus de la liste des offres."],
    titresService: ["Titres communs à toutes les pages de service"],
    titresOffre: ["Titres communs à toutes les pages d’offre"],
    seo: SEO,
  },
  "api::page-equipe.page-equipe": {
    nom: NOM_PAGE,
    titre: TITRE,
    intro: INTRO,
    gerantTexte: ["Présentation d’Emmanuel", "Le texte à côté de son portrait."],
    gerantNote: ["Note", "La phrase plus petite, sous la présentation."],
    gerantBouton: ["Texte du bouton", "Le bouton qui mène à la prise de rendez-vous."],
    gerantVideo: ["Texte du lien vers la vidéo", "La vidéo se règle dans les Réglages du site."],
    titreEquipe: ["Titre de l’équipe", "Au-dessus des personnes de l’agence."],
    titrePartenaires: ["Titre des partenaires", "Au-dessus des partenaires."],
    seo: SEO,
  },
  "api::page-engagements.page-engagements": {
    nom: NOM_PAGE,
    titre: TITRE,
    intro: INTRO,
    raisonTitre: ["Titre de la raison d’être", "Le petit titre au-dessus de la phrase."],
    raisonTexte: ["Raison d’être", "Une seule phrase, affichée en grand."],
    listeTitre: ["Titre de la liste", "S’il contient un nombre, pensez à le changer avec la liste."],
    listeImage: ["Photo de la liste", "Affichée à côté des engagements."],
    points: ["Engagements"],
    seo: SEO,
  },
  "api::pied-de-page.pied-de-page": {
    presentation: ["Présentation", "La phrase sous le logo."],
    question: ["Question", "Un retour à la ligne ici donne un retour à la ligne sur le site."],
    texteContact: ["Texte du bouton", "Le bouton qui mène à la page Contact."],
    coordonneesTitre: ["Titre des coordonnées", "Le téléphone et l’e-mail viennent des Réglages du site."],
    coordonneesTexte: ["Bureaux", "Un retour à la ligne ici donne un retour à la ligne sur le site."],
    reseauxTitre: ["Titre des réseaux sociaux", "Leurs adresses sont dans les Réglages du site."],
    partenaires: ["Groupes de partenaires"],
  },
  "api::reglages.reglages": {
    titre: ["Titre du site", "Celui de l’accueil dans Google. 60 caractères au plus."],
    description: ["Description du site", "Le texte sous le titre dans Google. 150 caractères au plus."],
    email: ["E-mail", "L’adresse affichée sur le site."],
    telephone: ["Téléphone", "Comme il doit s’afficher : 06 78 28 19 27. Il est aussi écrit dans « Pages : titres et introductions » (FAQ) et dans les mentions légales."],
    bureaux: ["Adresses des bureaux"],
    tva: ["Numéro de TVA", "Transmis à Google. Il est aussi écrit dans les mentions légales."],
    anneeCreation: ["Année de création", "La première année du copyright."],
    linkedin: ["LinkedIn", `${ADRESSE_WEB}. Vide : l’icône disparaît.`],
    instagram: ["Instagram", `${ADRESSE_WEB}. Vide : l’icône disparaît.`],
    facebook: ["Facebook", `${ADRESSE_WEB}. Vide : l’icône disparaît.`],
    youtube: ["Chaîne YouTube", `${ADRESSE_WEB}. Vide : l’icône disparaît.`],
    video: ["Vidéo d’Emmanuel"],
    imagePartage: ["Image de partage", "Affichée quand une page est partagée sur les réseaux sociaux. 1200 × 630 pixels."],
    iaRecherche: ["Recherche par les IA", "Activé : les IA peuvent lire le site pour répondre à une question et le citer."],
    iaEntrainement: ["Entraînement des IA", "Activé : les IA peuvent apprendre du site pour leurs prochaines versions."],
    finTexte: ["Phrase de fin de page", "Au bas des pages de service et d’offre."],
    finLien: ["Lien de fin de page", "Le texte du lien vers la page Contact."],
  },

  /* ------------------------------ Composants ------------------------------ */

  "shared.seo": {
    metaTitle: ["Titre pour Google", "60 caractères au plus. Vide : le nom de la page."],
    metaDescription: ["Description pour Google", "150 caractères au plus. Vide : l’introduction de la page."],
    shareImage: ["Image de partage", "1200 × 630 pixels. Vide : celle des Réglages du site, ou la photo de la page."],
    canonicalUrl: ["Adresse de référence", "Seulement si ce contenu existe déjà à une autre adresse. Sinon, laissez vide."],
    masquer: ["Cacher de Google", "La page reste en ligne, mais sort de Google et du plan du site."],
  },
  "shared.lien": {
    texte: ["Texte du lien", "Ce que le visiteur lit."],
    adresse: ["Adresse", "Une page du site (/contact) ou une adresse complète (https://…)."],
  },
  "shared.point": {
    titre: ["Titre", "Quelques mots."],
    texte: ["Texte", "Une phrase courte."],
  },
  "shared.encadre": {
    titre: ["Titre", "Facultatif."],
    texte: ["Texte", "Un retour à la ligne ici donne un retour à la ligne sur le site."],
    lien: ["Lien"],
  },
  "projet.fait": {
    nom: ["Nom", "Exemple : Lieu."],
    valeur: ["Valeur", "Exemple : Grenoble."],
    adresse: ["Lien", `Facultatif. ${ADRESSE_WEB}.`],
  },
  "accueil.ouverture": {
    titre: ["Titre", "La première phrase du site."],
    intro: ["Introduction", "Affichée sous le titre."],
    texteLien: ["Texte du lien", "Le lien vers les projets."],
    photo: ["Photo", "L’ordinateur dans la flèche. Son écran est à une place précise : ne la remplacez pas sans un développeur."],
    ecrans: ["Écrans qui défilent", "Les sites de clients montrés sur l’écran de l’ordinateur, dans cet ordre."],
    recitTitre: ["Titre suivant", "Apparaît quand la flèche s’ouvre."],
    recitTexte: ["Texte suivant", "Affiché sous ce deuxième titre."],
    recitLien: ["Texte du bouton suivant", "Le bouton vers les services."],
  },
  "accueil.logos": { logos: ["Logos", "Choisis dans « Logos clients », dans cet ordre."] },
  "accueil.services": {
    titre: ["Titre", "La liste vient de « Services ». Si le titre contient un nombre, pensez à le changer avec elles."],
  },
  "accueil.projets": {
    titre: ["Titre", "Au-dessus des projets."],
    projets: ["Projets", "Quatre projets. Le premier est le plus grand, le deuxième est large."],
  },
  "accueil.equipe": {
    titre: [
      "Titre",
      "Les personnes viennent de « Membres de l’équipe ». Si le titre contient un nombre, pensez à le changer avec elles.",
    ],
    titreAgence: ["Titre de l’équipe", "Au-dessus des personnes de l’agence."],
    titrePartenaires: ["Titre des partenaires", "Au-dessus des partenaires."],
    texteLien: ["Texte du lien", "Le lien vers la page Équipe."],
  },
  "accueil.avis": {
    titre: ["Titre", "Au-dessus des quatre premiers avis. Ils viennent de « Avis clients »."],
    photo: ["Photo", "Affichée à côté des avis."],
  },
  "accueil.cap-croissance": {
    titre: ["Titre", "Le titre du bloc."],
    texte: ["Texte", "Une phrase."],
    offre: ["Offre", "Le lien mène à sa page, et le bouton à son site."],
    texteLien: ["Texte du lien", "Le lien vers la page de l’offre."],
  },
  "accueil.blog": {
    titre: ["Titre", "Au-dessus des trois derniers articles, qui s’affichent tout seuls."],
    texteLien: ["Texte du lien", "Le lien vers le blog."],
  },
  "accueil.fin": {
    titre: ["Titre", "Le grand appel avant le pied de page."],
    texte: ["Texte", "Une phrase. Le téléphone affiché dessous vient des Réglages du site."],
  },
  "services.famille": {
    titre: ["Titre", "Exemple : Faire connaître."],
    texte: ["Texte", "Une phrase."],
    image: ["Photo", "Affichée à côté des services."],
    services: ["Services", "Dans cet ordre."],
  },
  "services.titres-service": {
    titrePoints: ["Titre des points", "Au-dessus de ce que comprend le service."],
    titreEquipe: ["Titre de l’équipe", "Au-dessus des personnes."],
    titreProjets: ["Titre des projets", "Au-dessus des projets montrés."],
    titreFin: ["Titre de fin", "Au-dessus de l’appel en bas de page."],
  },
  "services.titres-offre": {
    titrePoints: ["Titre des points", "Au-dessus de ce que comprend l’offre."],
    titreFin: ["Titre de fin", "Au-dessus de l’appel en bas de page."],
  },
  "pied.groupe": {
    titre: ["Titre du groupe", "Exemple : Partenariats."],
    logos: ["Logos"],
    noteTitre: ["Note", "Facultatif. Exemple : 5/5."],
    noteTexte: ["Texte de la note", "Facultatif. Affiché à droite des logos."],
  },
  "pied.logo": {
    nom: ["Nom du partenaire", "Lu à voix haute aux personnes qui ne voient pas le logo."],
    adresse: ["Lien", ADRESSE_WEB + "."],
    image: ["Logo", "De préférence sur fond transparent."],
    hauteur: ["Hauteur", "Facultatif. En pixels, entre 40 et 80, pour équilibrer les logos entre eux."],
  },
  "reglages.bureau": {
    ville: ["Ville", "Affichée sur le site."],
    departement: ["Département", "Exemple : Isère."],
    rue: ["Rue", "Transmise à Google. Elle est aussi écrite dans les mentions légales."],
    codePostal: ["Code postal", "Cinq chiffres."],
  },
  "reglages.video": {
    youtube: ["Identifiant YouTube", "Ce qui suit « v= » dans l’adresse de la vidéo. Exemple : DbzH0vHz8ec"],
    fichier: ["Fichier vidéo", "À la place de YouTube, si la vidéo n’y est pas."],
    titre: ["Titre", "La vidéo est proposée sur l’accueil et sur la page Équipe."],
    miseEnLigne: ["Mise en ligne le", "La date affichée sur YouTube. Google en a besoin."],
    minutes: ["Durée", "En minutes."],
    image: ["Image", "La petite photo sur laquelle on clique."],
    texteBouton: ["Texte du bouton", "S’il donne la durée, pensez à la changer avec la vidéo."],
    texteBoutonCourt: ["Texte court", "Pour les petits téléphones : il doit tenir sur une ligne."],
  },
};

/** Aides posées par une version précédente de ce fichier : la nouvelle les remplace. */
const ANCIENNES_AIDES = new Set([
  "Le texte de l’article. Les titres servent à construire son sommaire.",
  "Ne la changez pas sans raison : les liens existants vers cette page seraient cassés. Si vous la changez, ajoutez une Redirection de l’ancienne adresse vers la nouvelle.",
  "Comme il doit s’afficher : 06 78 28 19 27. Il est aussi écrit dans les Textes des pages (FAQ) et les mentions légales.",
  "Choisis parmi les fiches Logo client, dans cet ordre.",
  "La liste vient des fiches Service. Si le titre contient un nombre, pensez à le changer avec elles.",
  "Les personnes viennent des fiches Membre d’équipe. Si le titre contient un nombre, pensez à le changer avec elles.",
  "Au-dessus des quatre premiers avis. Ils viennent des fiches Avis client.",
]);

/**
 * Service existait avant son champ « nom ». Là où personne n'a changé la vue,
 * le nom passe en tête au lieu d'arriver tout en bas du formulaire.
 */
function rangerService({ settings, layouts }) {
  if (settings.mainField === "titre") settings.mainField = "nom";
  if (settings.defaultSortBy === "titre") settings.defaultSortBy = "nom";
  if (layouts.list.join() === "id,titre,slug,descriptionCourte") layouts.list[1] = "nom";

  const champs = new Map(layouts.edit.flat().map((champ) => [champ.name, champ]));
  if ([...champs.keys()].join() === "titre,slug,descriptionCourte,image,ordre,seo,nom,nomCourt,intro,points,equipe,projets") {
    layouts.edit = [
      ["nom", "nomCourt"],
      ["titre", "slug"],
      ["descriptionCourte", "intro"],
      ["points"],
      ["equipe", "projets"],
      ["image", "ordre"],
      ["seo"],
    ].map((rangee) => rangee.map((nom) => champs.get(nom)));
  }
}

/**
 * Ordre des champs d'un formulaire. Il ne remplace que la disposition d'origine :
 * une disposition changée à la main reste en place.
 *
 * Écriture : « champ:largeur », une rangée par texte. Une rangée fait 12.
 */
const DISPOSITIONS = {
  "api::article.article": {
    origines: ["titre:6 slug:6 | contenu:12 | image:6 datePublication:4 | tempsLecture:4 | seo:12 | categorie:6 auteur:6"],
    rangees: [
      "titre:12",
      "contenu:12",
      "image:6 categorie:6",
      "auteur:6 datePublication:6",
      "tempsLecture:6 slug:6",
      "seo:12",
    ],
  },
  "api::team-member.team-member": {
    origines: [
      // Base remplie avant le profil LinkedIn, puis base neuve
      "nom:6 poste:6 | photo:6 | articles:6 groupe:6 | ordre:4 linkedin:6",
      "nom:6 poste:6 | photo:6 linkedin:6 | bio:6 articles:6 | groupe:6 ordre:4",
    ],
    rangees: ["nom:6 poste:6", "photo:6 linkedin:6", "bio:12", "groupe:6 ordre:6", "articles:6"],
  },
};

function disposer(layouts, { origines, rangees }) {
  const actuelle = layouts.edit.map((rangee) => rangee.map(({ name, size }) => `${name}:${size}`).join(" ")).join(" | ");
  if (!origines.includes(actuelle)) return;
  layouts.edit = rangees.map((rangee) =>
    rangee.split(" ").map((champ) => {
      const [name, size] = champ.split(":");
      return { name, size: Number(size) };
    }),
  );
}

/** Pose les libellés et les aides qui ne l'ont pas encore été. Renvoie leur nombre. */
module.exports = async function poserLibelles(strapi) {
  const carnet = strapi.store({ type: "script", name: "import_contenus", key: "libelles" });
  const poses = new Set((await carnet.get()) ?? []);
  let nombre = 0;

  for (const [uid, champs] of Object.entries(LIBELLES)) {
    const estUnType = uid.startsWith("api::");
    const vues = strapi.plugin("content-manager").service(estUnType ? "content-types" : "components");
    const modele = estUnType ? vues.findContentType(uid) : vues.findComponent(uid);
    const vue = await vues.findConfiguration(modele);

    if (!poses.has(uid)) {
      // Une page unique porte le nom de son type (« Accueil »), pas son premier texte, choisi par défaut
      const premierTexte = Object.keys(modele.attributes).find((champ) => modele.attributes[champ].type === "string");
      if (modele.kind === "singleType" && vue.settings.mainField === premierTexte) vue.settings.mainField = "id";
      if (uid === "api::service.service") rangerService(vue);
      poses.add(uid);
    }

    const cleDisposition = `${uid} (disposition)`;
    if (DISPOSITIONS[uid] && !poses.has(cleDisposition)) {
      disposer(vue.layouts, DISPOSITIONS[uid]);
      // « bio » a longtemps été cachée : dans une disposition changée à la main, elle arrive à la fin
      if (champs.bio && !vue.layouts.edit.flat().some(({ name }) => name === "bio")) {
        vue.layouts.edit.push([{ name: "bio", size: 12 }]);
      }
      poses.add(cleDisposition);
    }

    for (const [champ, [libelle, aide]] of Object.entries(champs)) {
      const cle = `${uid} ${champ}`;
      const { edit, list } = vue.metadatas[champ];
      if (aide && ANCIENNES_AIDES.has(edit.description)) edit.description = aide;
      if (poses.has(cle)) continue;
      // Strapi met le nom du champ par défaut : un autre texte a été choisi à la main
      if (edit.label === champ) edit.label = libelle;
      if (list.label === champ) list.label = libelle;
      if (aide && !edit.description) edit.description = aide;
      poses.add(cle);
      nombre += 1;
    }
    await vues.updateConfiguration(modele, vue);
  }

  await carnet.set({ value: [...poses] });
  return nombre;
};
