import { adminApi, useAPIErrorHandler, useDocumentRBAC, useForm, useNotification } from '@strapi/strapi/admin';
import type { DocumentActionComponent, DocumentActionProps } from '@strapi/content-manager/strapi-admin';

export const DEMANDE = 'api::demande.demande';

type Demande = {
  email?: string;
  reponse?: string | null;
  notes?: string | null;
  statut?: string;
  reponseEnvoyeeLe?: string | null;
};

const { useEnvoieReponseMutation } = adminApi
  .enhanceEndpoints({ addTagTypes: ['Document', 'CountDocuments'] })
  .injectEndpoints({
    endpoints: (faire) => ({
      envoieReponse: faire.mutation<unknown, { documentId: string; data: Demande }>({
        query: ({ documentId, data }) => ({
          url: `/admin/demandes/${documentId}/reponse`,
          method: 'POST',
          data,
        }),
        // Réussi : la fiche et la liste se relisent. Échoué : la saisie reste à l'écran telle quelle
        invalidatesTags: (_resultat, erreur, { documentId }) =>
          erreur
            ? []
            : [
                { type: 'Document', id: `${DEMANDE}_${documentId}` },
                { type: 'Document', id: `${DEMANDE}_LIST` },
                'CountDocuments',
              ],
      }),
    }),
  });

const enLettres = (date: string) =>
  new Date(date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' });

/** Le bouton « Envoyer la réponse », sur la fiche d'une demande. */
export const EnvoyerReponse: DocumentActionComponent = ({ model, documentId, document }: DocumentActionProps) => {
  const saisie = useForm('EnvoyerReponse', ({ values }) => values as Demande);
  const peutModifier = useDocumentRBAC('EnvoyerReponse', ({ canUpdate }) => canUpdate);
  const { toggleNotification } = useNotification();
  const { _unstableFormatAPIError: enTexte } = useAPIErrorHandler();
  const [envoie, { isLoading }] = useEnvoieReponseMutation();

  if (model !== DEMANDE || !documentId || !document) return null;

  const { email, reponseEnvoyeeLe } = document as Demande;

  async function confirme() {
    const { reponse, notes, statut } = saisie;
    const resultat = await envoie({ documentId: documentId!, data: { reponse, notes, statut } });
    toggleNotification(
      'error' in resultat
        ? { type: 'danger', message: enTexte(resultat.error as Parameters<typeof enTexte>[0]) }
        : { type: 'success', message: `Réponse envoyée à ${email}.` },
    );
  }

  return {
    label: 'Envoyer la réponse',
    variant: 'secondary',
    disabled: !peutModifier || !saisie.reponse?.trim() || isLoading,
    loading: isLoading,
    position: 'panel',
    dialog: {
      type: 'dialog',
      title: 'Envoyer la réponse ?',
      variant: 'default',
      content: (
        <div style={{ fontSize: '1.4rem', lineHeight: 1.5, textAlign: 'center' }}>
          <p>
            Elle part par e-mail à <strong>{email}</strong>.
          </p>
          {reponseEnvoyeeLe && (
            <p style={{ marginTop: 12 }}>Une première réponse est déjà partie le {enLettres(reponseEnvoyeeLe)}.</p>
          )}
        </div>
      ),
      confirmLabel: 'Envoyer',
      onConfirm: confirme,
    },
  };
};

// Seulement dans la fiche : la liste n'a pas de formulaire à lire
EnvoyerReponse.position = 'panel';
