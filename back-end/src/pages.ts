import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const PAGE = 'api::page.page';

/** Les pages du site qui lisent leurs textes dans « Pages : titres et introductions ». */
const ADRESSES = [
  '/portfolio',
  '/references',
  '/blog',
  '/faq',
  '/contact',
  '/rendez-vous',
  '/plan-du-site',
];

/** Une erreur affichée sous le champ « Adresse de la page ». */
function refuse(message: string): never {
  throw new errors.ValidationError(message, {
    errors: [{ path: ['adresse'], message, name: 'ValidationError' }],
  });
}

/** Une fiche par page existante : une autre adresse, ou la même deux fois, ne s'afficherait nulle part. */
export function controleAdresses(strapi: Core.Strapi) {
  strapi.documents.use(async (contexte, suite) => {
    if (contexte.uid !== PAGE || !['create', 'update', 'clone'].includes(contexte.action)) {
      return suite();
    }

    const { documentId, data } = contexte.params as {
      documentId?: string;
      data?: { adresse?: string | null };
    };
    const adresse = data?.adresse;
    // Une modification qui ne touche pas à l'adresse, ou un brouillon encore vide
    if (!adresse && contexte.action !== 'clone') return suite();

    if (!adresse || !ADRESSES.includes(adresse)) {
      refuse(`Cette page n’existe pas sur le site. Adresses possibles : ${ADRESSES.join(', ')}.`);
    }

    const deja = await strapi.db.query(PAGE).findOne({
      where: {
        adresse,
        ...(contexte.action === 'update' && { documentId: { $ne: documentId } }),
      },
    });
    if (deja) refuse(`La page ${adresse} a déjà sa fiche : « ${deja.nom} ». Modifiez-la au lieu d’en créer une autre.`);

    return suite();
  });
}
