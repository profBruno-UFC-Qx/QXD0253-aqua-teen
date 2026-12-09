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

const plugins: Core.Config.Shared.ConfigFunction<Core.Config.Plugin> = ({ env }) => ({
  'users-permissions': {
    config: {
      jwtManagement: 'refresh',
      register: { allowedFields: ['fullName', 'whatsapp', 'accountType'] },
      sessions: {
        httpOnly: true,
        // O cookie de refresh do Strapi é marcado como "secure" por padrão em
        // produção. Quando a API roda atrás de um proxy interno (nginx/Caddy
        // em HTTP), o Strapi enxerga a conexão como não criptografada e o
        // cookie não pode ser enviado. Definimos o comportamento por ambiente.
        cookie: {
          secure: env.bool('COOKIE_SECURE', false),
          sameSite: env('COOKIE_SAME_SITE', 'lax'),
        },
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
});

export default plugins;
