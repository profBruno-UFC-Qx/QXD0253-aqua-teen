import { apiRequest } from './api.js';
import { criarCardProduto } from './card-produto.js';
import type { Produto } from './types.js';
import { obterElemento } from './util.js';

const listaProdutos = obterElemento<HTMLElement>('#lista-produtos');
const mensagem = obterElemento<HTMLElement>('#mensagem-produtos');

async function carregarCatalogo(): Promise<void> {
  try {
    const produtos = await apiRequest<Produto[]>('/catalogo-produtos');

    listaProdutos.replaceChildren();

    if (!Array.isArray(produtos) || produtos.length === 0) {
      mensagem.textContent =
        'Ainda não existem produtos disponíveis na feira.';
      return;
    }

    produtos.forEach((produto) => {
      listaProdutos.appendChild(criarCardProduto(produto));
    });

    mensagem.textContent =
      `${produtos.length} produtos disponíveis na feira.`;

  } catch (error) {
    mensagem.textContent =
      'Não foi possível carregar os produtos. Tente novamente mais tarde.';
    console.error('Erro ao carregar catálogo:', error);
  }
}

carregarCatalogo();
