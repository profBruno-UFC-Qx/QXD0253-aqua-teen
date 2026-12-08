/**
 * Build de produção do frontend.
 *
 * Compila o TypeScript e injeta a URL pública da API no arquivo gerado
 * js/config.js. A URL vem da variável de ambiente API_URL e, se ausente,
 * usa a URL do próprio site (mesma origem, servida pelo proxy do nginx).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = dirname(dirname(fileURLToPath(import.meta.url)));
const arquivo = join(raiz, 'js', 'config.js');

const urlPadrao = 'https://feira-digital.igtec.app.br/api';
const apiUrl = (process.env.API_URL || urlPadrao).replace(/\/+$/, '');

const conteudo = readFileSync(arquivo, 'utf8');
const atualizado = conteudo.replace(
  /export const API_URL = '.*?';/,
  `export const API_URL = '${apiUrl}';`
);

if (atualizado === conteudo) {
  console.error('Não foi possível localizar a constante API_URL em js/config.js.');
  process.exit(1);
}

writeFileSync(arquivo, atualizado);
console.log(`Build de produção concluído. API_URL = ${apiUrl}`);
