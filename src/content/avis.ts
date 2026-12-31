/**
 * Avis complets repris de websteem.com : seules l'orthographe et la ponctuation
 * ont été corrigées.
 */
export interface Avis {
  logo: string;
  nom: string;
  role: string;
  texte: string;
  /** Projet lié (identifiant de src/content/projets.ts) */
  projet?: string;
}

export const avis: Avis[] = [
  {
    logo: "/images/a-caf.webp",
    nom: "Gérard Vignaud",
    role: "Responsable informatique du Club Alpin Français Grenoble Isère",
    texte: "La société WebSteem a repris la gestion de notre site internet depuis fin 2023. Cette maintenance et le basculement de prestataire se sont faits sans aucune conséquence sur le fonctionnement. Nous sommes pleinement satisfaits des services de WebSteem.",
    projet: "caf",
  },
  {
    logo: "/images/a-resulgence.webp",
    nom: "Nathalie Rault Baboulaz",
    role: "Coach et formatrice chez Résulgence",
    texte: "Emmanuel Bertrand a su réaliser un site performant dans les délais courts que nous lui avions donnés. Il assure actuellement les évolutions de ce site avec un rapport qualité/prix intéressant. Au-delà de son savoir-faire technique, il sait créer une relation de confiance : c’est un vrai partenaire.",
    projet: "resulgence",
  },
  {
    logo: "/images/a-soleil.webp",
    nom: "Christiane Meyer Poulat",
    role: "Directrice de l’association Soleil Rouge",
    texte: "Collaborer avec Emmanuel, c’est avoir l’assurance du tout en un : écoute, humilité, force de proposition constructive avec le sourire constant. Un prestataire que Soleil Rouge recommande !",
  },
  {
    logo: "/images/a-cepelec.webp",
    nom: "Mélissa Lanfrey",
    role: "Service marketing et communication de Cepelec",
    texte: "Depuis le début de l’accompagnement, Emmanuel a toujours été extrêmement réactif vis-à-vis de nos demandes. Il a su nous conseiller et mettre en œuvre les actions nécessaires rapidement. À chaque nouvelle alerte ou mise à jour, il nous informe en temps réel du suivi et des actions à mettre en place. C’est pour nous un réel partenaire et nous le recommandons. Merci !",
  },
  {
    logo: "/images/a-windt.webp",
    nom: "Marianne De Windt",
    role: "Styliste-modéliste",
    texte: "Je suis ravie d’avoir trouvé, à travers WebSteem et son dirigeant Emmanuel Bertrand, une réponse et une solution pour régler tous mes problèmes web (mail, site internet, piratages…). Emmanuel est réactif et gère tout de A à Z. Son expertise et son professionnalisme ont permis une optimisation de mon site internet (analyse puis solutions pour un meilleur référencement).",
  },
  {
    logo: "/images/a-lerda.webp",
    nom: "Jean-Michel Lerda",
    role: "Kinésithérapeute D.E.",
    texte: "Merci à WebSteem et spécialement à Emmanuel Bertrand pour la création du site internet de notre cabinet de kinésithérapie. Un réel plus pour notre communication avec nos partenaires professionnels médecins, nos confrères et nos patients. Emmanuel a su à merveille nous conseiller pour l’organisation du contenu du site par sa grande expérience. Et merci encore pour sa disponibilité, même tardive le soir !",
  },
  {
    logo: "/images/a-nicollet.webp",
    nom: "Céline Nicollet",
    role: "Gérante de la société Nicollet, chauffagiste à Guilherand-Granges",
    texte: "Nous avons eu le plaisir de collaborer avec WebSteem et M. Emmanuel Bertrand pour la refonte de notre site internet, et nous sommes extrêmement satisfaits du résultat. Dès le début, M. Bertrand a su appréhender et comprendre nos besoins et nos attentes. Son approche professionnelle et ses compétences techniques ont permis de transformer notre vision en une réalité tangible. Les délais ont été respectés et le travail a été réalisé avec un souci constant de qualité. M. Bertrand a été très réactif et disponible pour répondre à nos questions et ajuster les détails selon nos demandes au fil des semaines. Le résultat : un site web fonctionnel, attrayant et intuitif, en adéquation totale avec nos souhaits. Nous recommandons vivement la société WebSteem à toute structure souhaitant bénéficier d’une prestation de qualité et d’un service irréprochable. L’expertise et le dévouement de M. Bertrand ont largement contribué au succès de notre projet web. Merci encore pour ce travail exceptionnel.",
    projet: "nicollet",
  },
  {
    logo: "/images/a-ez.webp",
    nom: "Erich Zann",
    role: "Photographe professionnel",
    texte: "J’ai eu l’occasion de travailler avec Emmanuel Bertrand, de la société WebSteem, pour refaire mon site internet de photographe. Je me suis senti accompagné dans tout le processus. Il a su comprendre mes besoins, trouver un thème qui corresponde à mes envies. Un travail tout en finesse et passion. Il a le désir de l’excellence dans ses œuvres. Un énorme merci, je suis heureux et fier de mon nouveau site internet !",
    projet: "ez",
  },
  {
    logo: "/images/a-axa.webp",
    nom: "Hassina Boualita",
    role: "Agent général AXA Prévoyance & Patrimoine",
    texte: "J’ai apprécié de faire appel à l’expertise de WebSteem, qui a su comprendre mes besoins et y a répondu de la meilleure des manières. Grâce à WebSteem, j’ai amélioré mon image et défini une stratégie de webmarketing qui a accru ma notoriété sur Internet et m’a permis de gagner de nouveaux clients. Je recommande vivement leurs services.",
  },
  {
    logo: "/images/a-gerlac.webp",
    nom: "Denis Gerlac",
    role: "Kinésithérapeute-orthésiste",
    texte: "Je tiens à exprimer ma profonde gratitude pour le travail exceptionnel qu’Emmanuel Bertrand a accompli sur mon site web. Son professionnalisme, sa créativité et son attention aux détails ont dépassé toutes mes attentes. Je suis vraiment ravi du résultat final et je le remercie sincèrement pour sa remarquable contribution.",
  },
  {
    logo: "/images/a-caprio.webp",
    nom: "Joseph Caprio",
    role: "Photographe",
    texte: "Emmanuel Bertrand est très attentif et très à l’écoute pour aider les gens à améliorer leur positionnement dans leur activité, en leur proposant la formule la mieux adaptée à leurs besoins. Merci à lui.",
  },
];
