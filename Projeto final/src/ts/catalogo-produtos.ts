import { apiRequest } from './api.js';
import { criarCardProduto, filtrarProdutos } from './card-produto.js';
import type { Produto } from './types.js';
import { obterElemento } from './util.js';

const listaProdutos = obterElemento<HTMLElement>('#lista-produtos');
const mensagem = obterElemento<HTMLElement>('#mensagem-produtos');
const busca = obterElemento<HTMLInputElement>('#busca-produtos');

let produtosCarregados: Produto[] = [];

function renderizarCatalogo(produtos: Produto[]): void {
  listaProdutos.replaceChildren();

  if (produtos.length === 0) {
    mensagem.textContent = produtosCarregados.length
      ? 'Nenhum produto encontrado para a sua busca.'
      : 'Ainda não existem produtos disponíveis na feira.';
    return;
  }

  produtos.forEach((produto) => {
    listaProdutos.appendChild(criarCardProduto(produto));
  });

  mensagem.textContent = produtosCarregados.length > 1
    ? `${produtos.length} de ${produtosCarregados.length} produtos disponíveis na feira.`
    : '1 produto disponível na feira.';
}

async function carregarCatalogo(): Promise<void> {
  try {
    const produtos = await apiRequest<Produto[]>('/catalogo-produtos');

    produtosCarregados = Array.isArray(produtos) ? produtos : [];
    renderizarCatalogo(produtosCarregados);
  } catch (error) {
    mensagem.textContent =
      'Não foi possível carregar os produtos. Tente novamente mais tarde.';
    console.error('Erro ao carregar catálogo:', error);
  }
}

busca.addEventListener('input', () => {
  renderizarCatalogo(filtrarProdutos(produtosCarregados, busca.value));
});

carregarCatalogo();
