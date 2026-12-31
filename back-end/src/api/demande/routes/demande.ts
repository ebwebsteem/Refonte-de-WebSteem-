/** Le site écrit, il ne lit jamais : ni liste, ni fiche. */
const route = (path: string, handler: string) => ({
  method: 'POST',
  path,
  handler,
  config: { policies: ['api::demande.jeton-du-site'] },
});

export default {
  routes: [route('/demandes', 'demande.cree'), route('/demandes/creneau', 'demande.ajouteCreneau')],
};
