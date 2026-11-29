import type { OpcoesRequisicao, RespostaErroApi } from './types.js';

const API_URL = 'http://localhost:1337/api';

const rotasPublicas = ['/auth/local', '/cadastro', '/catalogo-feirantes', '/catalogo-produtos'];

export function urlMidia(caminho: string): string {
  return new URL(caminho, API_URL).href;
}

function obterMensagemResposta(dados: unknown): string {
  const mensagemPadrao = 'Não foi possível realizar a operação.';

  if (typeof dados !== 'object' || dados === null) {
    return mensagemPadrao;
  }

  const resposta = dados as RespostaErroApi;
  return resposta.error?.message || resposta.message || mensagemPadrao;
}

export async function apiRequest<T>(
  endpoint: string,
  options: OpcoesRequisicao = {}
): Promise<T> {
  const token = sessionStorage.getItem('jwt');

  const headers: Record<string, string> = { ...options.headers };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] ??= 'application/json';
  }

  const rotaPublica = rotasPublicas.includes(endpoint) || endpoint.startsWith('/catalogo-feirantes/');
  if (token && !rotaPublica) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const dados: unknown = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(obterMensagemResposta(dados));
  }

  return dados as T;
}

export async function uploadImagem(arquivo: File): Promise<number> {
  const formulario = new FormData();
  formulario.append('files', arquivo);

  const arquivos = await apiRequest<{ id: number }[]>('/upload', {
    method: 'POST',
    body: formulario,
  });
  if (!arquivos[0]) throw new Error('Erro ao enviar imagem.');
  return arquivos[0].id;
}
