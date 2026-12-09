/**
 * URL base da API REST do Strapi.
 *
 * O valor padrão serve ao ambiente de desenvolvimento (Strapi na porta 1337).
 * Em produção, o script "build:producao" substitui esta linha por sed com a
 * URL pública do site, sem exigir alteração manual de código.
 */
export const API_URL = 'http://localhost:1337/api';
