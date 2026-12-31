/** Le lien « Demandes reçues » du menu, avec le nombre de demandes « À traiter ». */
import { useEffect } from 'react';
import { Badge } from '@strapi/design-system';
import { Mail } from '@strapi/icons';
import { adminApi } from '@strapi/strapi/admin';
import { styled } from 'styled-components';
import { DEMANDE } from './EnvoyerReponse';

const UNE_MINUTE = 60_000;

/** Le dernier nombre connu, pour le nom du lien : Strapi le lit chaque fois qu'il dessine le menu. */
let aTraiter = 0;

/** Strapi redessine son menu dès que cette information change : la recopier suffit. */
const redessineLeMenu = () =>
  adminApi.util.updateQueryData('information' as never, undefined as never, (info: object) => ({ ...info }) as never);

const { useNombreATraiterQuery } = adminApi.enhanceEndpoints({ addTagTypes: ['CountDocuments'] }).injectEndpoints({
  endpoints: (faire) => ({
    nombreATraiter: faire.query<number, void>({
      query: () => ({
        url: `/content-manager/collection-types/${DEMANDE}`,
        config: { params: { pageSize: 1, filters: { statut: { $eq: 'À traiter' } } } },
      }),
      transformResponse: ({ pagination }: { pagination: { total: number } }) => pagination.total,
      // Strapi relit ce nombre après chaque fiche modifiée ou supprimée
      providesTags: ['CountDocuments'],
      onQueryStarted: (_, { dispatch, queryFulfilled }) =>
        queryFulfilled.then(
          ({ data }) => {
            if (data === aTraiter) return;
            aTraiter = data;
            dispatch(redessineLeMenu());
          },
          () => {}, // Relecture ratée : le dernier nombre reste affiché
        ),
    }),
  }),
});

/** Même aspect que la pastille des Paramètres, qui vient de Strapi. */
const Pastille = styled(Badge)`
  border-radius: ${({ theme }) => theme.spaces[10]};
  height: 2rem;

  span {
    color: ${({ theme }) => theme.colors.neutral0};
  }
`;

function Icone(props: React.SVGProps<SVGSVGElement>) {
  const { data: nombre = 0, refetch } = useNombreATraiterQuery(undefined, { refetchOnMountOrArgChange: true });

  useEffect(() => {
    const relis = () => {
      if (!document.hidden) refetch();
    };
    const minuteur = setInterval(relis, UNE_MINUTE);
    document.addEventListener('visibilitychange', relis);
    return () => {
      clearInterval(minuteur);
      document.removeEventListener('visibilitychange', relis);
    };
  }, [refetch]);

  return (
    <>
      <Mail {...props} />
      {nombre > 0 && (
        <Pastille position="absolute" top="-0.8rem" left="1.7rem" width="2.3rem" backgroundColor="primary600">
          {nombre > 9 ? '9+' : nombre}
        </Pastille>
      )}
    </>
  );
}

export const lienDemandes = {
  to: `content-manager/collection-types/${DEMANDE}`,
  icon: Icone,
  intlLabel: {
    id: 'demandes.menu',
    get defaultMessage() {
      return aTraiter ? `Demandes reçues, ${aTraiter} à traiter` : 'Demandes reçues';
    },
  },
  permissions: [{ action: 'plugin::content-manager.explorer.read', subject: DEMANDE }],
  position: 2,
};
