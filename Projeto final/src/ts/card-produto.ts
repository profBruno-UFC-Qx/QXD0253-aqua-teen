import { urlMidia } from './api.js';
import { adicionarAoCarrinho } from './carrinho.js';
import type { Produto } from './types.js';
import { formatarPreco, normalizarTexto } from './util.js';

export function filtrarProdutos(produtos: Produto[], termo: string): Produto[] {
  const busca = normalizarTexto(termo);
  if (!busca) return produtos;

  return produtos.filter((produto) => {
    const nome = normalizarTexto(produto.nome);
    const descricao = normalizarTexto(produto.descricao || '');
    const banca = normalizarTexto(produto.feirante?.nome_da_barraca || '');
    return nome.includes(busca) || descricao.includes(busca) || banca.includes(busca);
  });
}

export function criarCardProduto(produto: Produto): HTMLElement {
  const card = document.createElement('article');
  card.className = 'produto-card';
  if (produto.imagem?.url) {
    const imagem = document.createElement('img');

    imagem.src = urlMidia(produto.imagem.url);

    imagem.alt = produto.imagem.alternativeText || produto.nome;
    imagem.className = 'produto-imagem';

    card.appendChild(imagem);
  }

  const nome = document.createElement('h3');
  nome.className = 'titulo-item';
  nome.textContent = produto.nome;

  const descricao = document.createElement('p');
  descricao.className = 'texto';
  descricao.textContent =
    produto.descricao || 'Produto disponível na feira.';

  const preco = document.createElement('p');
  preco.className = 'produto-preco';
  preco.textContent = formatarPreco(produto.preco);

  const barraca = document.createElement('p');
  barraca.className = 'produto-feirante';
  barraca.textContent =
    `Vendido por: ${produto.feirante?.nome_da_barraca || 'Feirante da feira'}`;

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn btn-success produto-adicionar';
  botao.textContent = 'Adicionar ao carrinho';
  const mensagem = document.createElement('p');
  mensagem.className = 'produto-mensagem';
  mensagem.setAttribute('role', 'status');
  mensagem.setAttribute('aria-live', 'polite');
  botao.addEventListener('click', () => {
    mensagem.textContent = adicionarAoCarrinho(produto)
      ? 'Adicionado ao carrinho.'
      : 'Este produto não está disponível para pedidos.';
  });

  card.append(nome, descricao, preco, barraca, botao, mensagem);

  return card;
}
