import { createHash } from 'node:crypto';
import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';
import { codeErreur, envoieCourriel } from '../../../courriel';

const UID = 'api::demande.demande';
const UNE_HEURE = 60 * 60 * 1000;

/** Ce que le site peut envoyer. Les choix permis (besoin, budget, délai) sont dans schema.json. */
const LIBELLES = {
  origine: 'Origine',
  prenom: 'Prénom',
  nom: 'Nom',
  email: 'E-mail',
  telephone: 'Téléphone',
  entreprise: 'Entreprise',
  fonction: 'Fonction',
  besoin: 'Besoin',
  budget: 'Budget',
  delai: 'Délai',
  jour: 'Jour proposé',
  heure: 'Heure proposée',
  message: 'Message',
};

type Champ = keyof typeof LIBELLES;
type Demande = Partial<Record<Champ, string>>;

const CHAMPS = Object.keys(LIBELLES) as Champ[];

/**
 * Longueurs permises. Dans schema.json, elles s'afficheraient sous chaque champ
 * de la fiche, alors que personne ne les y remplit.
 */
const LONGUEURS: Record<string, number> = { email: 160, telephone: 30, entreprise: 120, fonction: 120, message: 3000 };
const LONGUEUR_COURANTE = 60;

/** Champs obligatoires en plus de ceux de schema.json (prénom, nom, e-mail). */
const EN_PLUS = new Map<string | undefined, Champ[]>([
  ['Contact', ['besoin', 'budget', 'delai']],
  ['Rendez-vous', ['jour', 'heure']],
]);

const EMAIL = /^[\w!#$%&'*+/=?^`{|}~-]+(\.[\w!#$%&'*+/=?^`{|}~-]+)*@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z]([a-z\d-]*[a-z])?$/i;
const HEURE = /^([01]?\d|2[0-3]) h( [0-5]\d)?$/;
/** La clé est tirée au hasard par le navigateur du visiteur, au format UUID. */
const CLE = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i;

function refuse(message: string): never {
  throw new errors.ValidationError(message);
}

/** Les textes reçus, sans espaces en trop. Un champ inconnu, ou autre chose qu'un texte, est refusé. */
function lis(recu: unknown, permis: string[]) {
  if (typeof recu !== 'object' || recu === null || Array.isArray(recu)) refuse('Demande illisible');

  const textes: Record<string, string> = {};
  for (const [champ, valeur] of Object.entries(recu)) {
    if (!permis.includes(champ)) refuse(`Champ inconnu : ${champ.slice(0, 40)}`);
    if (typeof valeur !== 'string') refuse(`Texte attendu : ${champ}`);
    // Une seule ligne partout, sauf dans le message
    const texte = champ === 'message' ? valeur.trim() : valeur.replace(/\s+/g, ' ').trim();
    if (texte.length > (LONGUEURS[champ] ?? LONGUEUR_COURANTE)) refuse(`Texte trop long : ${champ}`);
    if (texte) textes[champ] = texte;
  }
  return textes;
}

/** Aujourd'hui à Paris, au format 2027-01-05. */
const aujourdhui = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date());

function verifieCreneau({ jour, heure }: Demande) {
  const date = new Date(`${jour}T00:00:00Z`);
  // Le 31 février devient le 3 mars : on compare à ce qui a été demandé
  const existe = !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === jour;
  if (!existe || date.getUTCDay() % 6 === 0 || jour <= aujourdhui()) refuse('Jour refusé');
  if (!HEURE.test(heure ?? '')) refuse('Heure refusée');
}

/** Seule l'empreinte de la clé est gardée. */
function empreinte(cle: string | undefined) {
  if (!cle || !CLE.test(cle)) refuse('Clé refusée');
  return createHash('sha256').update(cle.toLowerCase()).digest('hex');
}

const enLettres = (jour: string) =>
  new Date(`${jour}T00:00:00Z`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default ({ strapi }: { strapi: Core.Strapi }) => {
  /**
   * Prévient l'agence, sans faire attendre le visiteur. Un échec n'a pas de
   * conséquence sur la demande, déjà enregistrée. Rien de personnel dans les journaux.
   */
  async function previens(demande: Demande, creneauAjoute: boolean) {
    const qui = `${demande.prenom} ${demande.nom}`;
    const quand = demande.jour && `${enLettres(demande.jour)} à ${demande.heure}`;
    const lignes = CHAMPS.filter((champ) => demande[champ] && !['jour', 'heure', 'message'].includes(champ)).map(
      (champ) => `${LIBELLES[champ]} : ${demande[champ]}`,
    );
    if (quand) lignes.push(`Créneau proposé : ${quand}`);
    if (demande.message) lignes.push('', 'Message :', demande.message);

    try {
      await envoieCourriel(strapi, {
        repondreA: demande.email,
        objet: creneauAjoute ? `Créneau proposé par ${qui} : ${quand}` : `Nouvelle demande de ${qui}`,
        texte: [
          creneauAjoute ? 'Un créneau a été ajouté à cette demande.' : 'Une demande est arrivée par le site.',
          '',
          ...lignes,
          '',
          '--',
          `« Répondre » écrit directement à ${qui}. La demande est aussi dans Strapi, « Demandes reçues ».`,
        ].join('\n'),
      });
    } catch (erreur) {
      strapi.log.warn(`Demande enregistrée, mais l'agence n'a pas été prévenue par e-mail (${codeErreur(erreur)})`);
    }
  }

  return {
    /**
     * Enregistre une demande. La même clé reçue deux fois ne crée qu'une demande :
     * la première réponse a pu se perdre en route, et le visiteur réessayer.
     */
    async cree(recu: unknown) {
      const { cle, ...demande } = lis(recu, [...CHAMPS, 'cle']) as Demande & { cle?: string };

      const enPlus = EN_PLUS.get(demande.origine) ?? refuse('Origine refusée');
      const manque = enPlus.find((champ) => !demande[champ]);
      if (manque) refuse(`Champ obligatoire : ${manque}`);
      if (!EMAIL.test(demande.email ?? '')) refuse('E-mail refusé');
      if (demande.jour || demande.heure) verifieCreneau(demande);

      const signature = empreinte(cle);
      if (await strapi.db.query(UID).count({ where: { cle: signature } })) return;

      try {
        await strapi.documents(UID).create({ data: { ...demande, cle: signature } as never });
      } catch (erreur) {
        if (erreur instanceof errors.ApplicationError) throw erreur;
        // L'erreur de la base contient toute la demande : elle irait dans les journaux
        throw new Error(`Demande non enregistrée (${codeErreur(erreur)})`);
      }
      void previens(demande, false);
    },

    /**
     * Ajoute un créneau à une demande qui vient d'être créée. La clé vaut une
     * heure et une seule fois : un créneau déjà posé ne change plus.
     */
    async ajouteCreneau(recu: unknown) {
      const { cle, jour, heure } = lis(recu, ['cle', 'jour', 'heure']);
      verifieCreneau({ jour, heure });

      const demande = await strapi.db.query(UID).findOne({
        where: { cle: empreinte(cle), createdAt: { $gt: new Date(Date.now() - UNE_HEURE) } },
      });
      if (!demande) return false;
      // Le même créneau une deuxième fois : la première réponse s'était perdue
      if (demande.jour) return demande.jour === jour && demande.heure === heure;

      const { count } = await strapi.db.query(UID).updateMany({
        where: { id: demande.id, jour: { $null: true } },
        data: { jour, heure },
      });
      if (count === 0) return false;

      void previens({ ...demande, jour, heure }, true);
      return true;
    },
  };
};
