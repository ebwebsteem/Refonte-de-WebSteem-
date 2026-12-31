import type { Core } from '@strapi/strapi';

const allowedMediaTypes = [
  'image/*',
  'video/*',
  'audio/*',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.*',
  'text/plain',
  'text/csv',
];

const deniedTypes = [
  'image/svg+xml',
  'application/vnd.microsoft.portable-executable',
  'application/x-msdownload',
  'application/x-msdos-program',
  'application/x-executable',
  'application/x-dosexec',
  'application/x-sh',
  'text/x-shellscript',
  'application/x-mach-binary',
];

/** Les e-mails partent par la messagerie de l'agence. Réglages expliqués dans .env.example. */
function courriel(env: Core.Config.Shared.ConfigParams['env']) {
  const port = Number(env('SMTP_PORT')) || 465;
  const user = env('SMTP_USERNAME');

  return {
    provider: 'nodemailer',
    providerOptions: {
      host: env('SMTP_HOST'),
      port,
      // 465 : chiffré dès la connexion. 587 : chiffré juste après, et refusé sinon
      secure: port === 465,
      requireTLS: port === 587,
      ...(user && { auth: { user, pass: env('SMTP_PASSWORD') } }),
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    },
    settings: {
      defaultFrom: env('SMTP_FROM'),
      defaultReplyTo: env('DEMANDES_EMAIL'),
    },
  };
}

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  'users-permissions': {
    config: {
      jwtManagement: 'refresh',
      sessions: {
        httpOnly: true,
      },
    },
  },
  upload: {
    config: {
      security: {
        allowedTypes: allowedMediaTypes,
        deniedTypes,
      },
    },
  },
  // Sans serveur SMTP, Strapi garde son fournisseur d'e-mails par défaut
  ...(env('SMTP_HOST') && { email: { config: courriel(env) } }),
});

export default config;
