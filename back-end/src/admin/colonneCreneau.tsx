import { DEMANDE } from './EnvoyerReponse';

type Colonne = {
  name: string;
  cellFormatter?: (fiche: Record<string, unknown>, colonne: unknown, contexte: { model: string }) => React.ReactNode;
};
type Liste = { displayedHeaders: Colonne[] };

const enLettres = (jour: string) =>
  new Date(`${jour}T00:00:00Z`).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Dans la liste des demandes, la colonne du jour montre aussi l'heure : « jeu. 7 janv. 2027 à 10 h 30 ». */
export function colonneCreneau<T extends Liste>(liste: T): T {
  return {
    ...liste,
    displayedHeaders: liste.displayedHeaders.map((colonne) =>
      colonne.name !== 'jour'
        ? colonne
        : {
            ...colonne,
            cellFormatter: ({ jour, heure }, _colonne, { model }) => (
              <span style={{ fontSize: '1.4rem' }}>
                {model === DEMANDE && jour ? `${enLettres(String(jour))} à ${heure}` : '-'}
              </span>
            ),
          },
    ),
  };
}
