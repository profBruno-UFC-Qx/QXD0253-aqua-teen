import { apiRequest, urlMidia } from './api.js';
import { criarCardProduto, filtrarProdutos } from './card-produto.js';
import type { BancaPublica, Produto } from './types.js';
import { obterElemento, obterMensagemErro } from './util.js';

interface BancaDetalhada extends BancaPublica {
  produtos: Produto[];
}

const mensagem = obterElemento<HTMLElement>('#mensagem-feirante');
const conteudo = obterElemento<HTMLElement>('#conteudo-feirante');
const lista = obterElemento<HTMLElement>('#lista-produtos');
const mensagemProdutos = obterElemento<HTMLElement>('#mensagem-produtos');
const busca = obterElemento<HTMLInputElement>('#busca-produtos');

let produtosBarraca: Produto[] = [];

function renderizarProdutosBarraca(): void {
  const produtos = filtrarProdutos(produtosBarraca, busca.value);
  lista.replaceChildren();
  busca.hidden = produtosBarraca.length === 0;

  if (produtos.length === 0) {
    mensagemProdutos.textContent = produtosBarraca.length
      ? 'Nenhum produto encontrado para a sua busca.'
      : 'Esta barraca ainda não tem produtos disponíveis.';
    return;
  }

  produtos.forEach((produto) => lista.appendChild(criarCardProduto(produto)));
  mensagemProdutos.textContent = '';
}

busca.addEventListener('input', renderizarProdutosBarraca);

async function carregarBarraca(): Promise<void> {
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    mensagem.textContent = 'Escolha uma barraca na página de feirantes.';
    return;
  }

  try {
    const banca = await apiRequest<BancaDetalhada>(`/catalogo-feirantes/${encodeURIComponent(id)}`);
    if (!Array.isArray(banca.produtos)) throw new Error('Resposta inválida da barraca.');

    document.title = `${banca.nome_da_barraca} | Feira Digital de Baturité`;
    obterElemento<HTMLElement>('#nome-barraca').textContent = banca.nome_da_barraca;
    obterElemento<HTMLElement>('#nome-feirante').textContent = banca.nome
      ? `Feirante: ${banca.nome}` : 'Nome do feirante não informado';
    obterElemento<HTMLElement>('#descricao-barraca').textContent = banca.descricao || 'Descrição não informada.';
    obterElemento<HTMLElement>('#whatsapp-barraca').textContent = banca.whatsapp
      ? `WhatsApp: ${banca.whatsapp}` : 'WhatsApp não informado';

    const foto = obterElemento<HTMLImageElement>('#foto-feirante');
    if (banca.foto) {
      foto.src = urlMidia(banca.foto.url);
      foto.alt = banca.foto.alternativeText || `Banca ${banca.nome_da_barraca}`;
      foto.classList.remove('foto-banca--logo');
    } else {
      foto.src = '../img/logotipo.jpg';
      foto.alt = `Logo da Feira Digital para ${banca.nome_da_barraca}`;
      foto.classList.add('foto-banca--logo');
    }
    obterElemento<HTMLElement>('#foto-barraca').hidden = false;

    produtosBarraca = banca.produtos;
    renderizarProdutosBarraca();

    mensagem.textContent = '';
    conteudo.hidden = false;
  } catch (erro) {
    mensagem.textContent = `Não foi possível carregar a barraca. ${obterMensagemErro(erro)}`;
  }
}

carregarBarraca();
