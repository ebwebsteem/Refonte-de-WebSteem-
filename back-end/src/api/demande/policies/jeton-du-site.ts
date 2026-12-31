import type { Context } from 'koa';

/**
 * Strapi a déjà vérifié que le jeton a le droit d'appeler cette route. Ici, on
 * écarte en plus les jetons « Accès total » et les comptes de visiteurs : le
 * jeton des demandes ne doit servir qu'à elles.
 */
export default ({ state }: Context) =>
  state.auth?.strategy?.name === 'content-api-token' && state.auth.credentials?.type === 'custom';
