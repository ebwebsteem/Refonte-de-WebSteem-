/** Questions fréquentes : /faq. */
export interface Question {
  question: string;
  reponse: string;
}

export const questions: Question[] = [
  {
    question: "Avec qui vais-je parler ?",
    reponse: "Avec Emmanuel Bertrand. Il pilote chaque projet, seul ou avec les partenaires qu’il réunit et coordonne.",
  },
  {
    question: "Pour quelles entreprises travaillez-vous ?",
    reponse:
      "Des TPE, des PME, des commerçants et des associations. Nos clients sont avocats, photographes, torréfacteurs, kinésithérapeutes ou gérants de skateshop.",
  },
  {
    question: "Pouvez-vous reprendre un site fait par une autre agence ?",
    reponse:
      "Oui. C’est ce que nous avons fait en 2023 pour le Club Alpin Français Grenoble Isère, dont l’agence cessait son activité.",
  },
  {
    question: "Que se passe-t-il après la mise en ligne ?",
    reponse: "Si vous le souhaitez, nous assurons la maintenance de votre site et ses évolutions.",
  },
  {
    question: "Quels outils utilisez-vous ?",
    reponse: "WordPress, PrestaShop, Drupal, Symfony ou React, selon votre projet.",
  },
  {
    question: "Où êtes-vous ?",
    reponse: "À Grenoble, en Isère, à Saint-Cyr-sur-Mer, dans le Var, et partout en France en visio.",
  },
  {
    question: "Combien coûte un site ?",
    reponse: "Cela dépend de votre projet. Le devis est gratuit et sans engagement.",
  },
];
