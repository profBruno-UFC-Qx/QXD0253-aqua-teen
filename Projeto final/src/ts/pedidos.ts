import { apiRequest } from './api.js';
import { obterMinhaConta } from './auth.js';
import {
  alterarQuantidade,
  obterCarrinho,
  ouvirCarrinho,
  removerDoCarrinho,
  removerPedidoDoCarrinho,
} from './carrinho.js';
import type { ItemCarrinho, Pedido } from './types.js';
import { formatarPreco, obterElemento, obterMensagemErro } from './util.js';

type ProximoStatus = 'aceito' | 'concluido' | 'cancelado';
type VisaoPedido = 'compra' | 'venda';

const STATUS_PEDIDO: Record<Pedido['status'], string> = {
  pendente: 'Pendente',
  aceito: 'Aceito',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

const listaCarrinho = obterElemento<HTMLElement>('#lista-carrinho');
const mensagemCarrinho = obterElemento<HTMLElement>('#mensagem-carrinho');
const entrarParaPedir = obterElemento<HTMLAnchorElement>('#entrar-para-pedir');
const secaoHistorico = obterElemento<HTMLElement>('#secao-historico');
const mensagemPedidos = obterElemento<HTMLElement>('#mensagem-pedidos');
const listaPedidos = obterElemento<HTMLElement>('#lista-pedidos');
const secaoRecebidos = obterElemento<HTMLElement>('#secao-recebidos');
const mensagemRecebidos = obterElemento<HTMLElement>('#mensagem-recebidos');
const listaRecebidos = obterElemento<HTMLElement>('#lista-recebidos');

function elemento<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  classe?: string,
  texto?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (classe) node.className = classe;
  if (texto) node.textContent = texto;
  return node;
}

function agruparItens(itens: ItemCarrinho[]): Map<string, ItemCarrinho[]> {
  const grupos = new Map<string, ItemCarrinho[]>();
  for (const item of itens) {
    const grupo = grupos.get(item.feirante) || [];
    grupo.push(item);
    grupos.set(item.feirante, grupo);
  }
  return grupos;
}

function renderizarCarrinho(): void {
  const itens = obterCarrinho();
  listaCarrinho.replaceChildren();
  entrarParaPedir.hidden = Boolean(sessionStorage.getItem('jwt')) || itens.length === 0;
  mensagemCarrinho.textContent = itens.length
    ? 'Cada banca recebe um pedido separado.'
    : 'Seu carrinho está vazio.';

  for (const grupo of agruparItens(itens).values()) {
    const cartao = elemento('article', 'card shadow-sm');
    const corpo = elemento('div', 'card-body');
    corpo.appendChild(elemento('h3', 'h5 fw-bold', grupo[0].nomeDaBanca));

    let total = 0;
    for (const item of grupo) {
      total += item.preco * item.quantidade;
      const linha = elemento('div', 'd-flex flex-wrap align-items-center gap-3 border-bottom py-3');
      const descricao = elemento('div', 'flex-grow-1');
      descricao.append(
        elemento('strong', '', item.nome),
        elemento('p', 'mb-0 text-secondary', `${formatarPreco(item.preco)} cada`)
      );

      const controles = elemento('div', 'd-flex align-items-center gap-2');
      const menos = elemento('button', 'btn btn-outline-secondary');
      menos.type = 'button';
      menos.textContent = '-';
      menos.setAttribute('aria-label', `Diminuir quantidade de ${item.nome}`);
      menos.disabled = item.quantidade <= 1;
      menos.addEventListener('click', () => alterarQuantidade(item.produto, item.quantidade - 1));

      const quantidade = elemento('span', 'fw-semibold text-center');
      quantidade.textContent = String(item.quantidade);
      quantidade.style.minWidth = '2rem';

      const mais = elemento('button', 'btn btn-outline-secondary');
      mais.type = 'button';
      mais.textContent = '+';
      mais.setAttribute('aria-label', `Aumentar quantidade de ${item.nome}`);
      mais.disabled = item.quantidade >= 99;
      mais.addEventListener('click', () => alterarQuantidade(item.produto, item.quantidade + 1));

      const remover = elemento('button', 'btn btn-link text-danger');
      remover.type = 'button';
      remover.textContent = 'Remover';
      remover.addEventListener('click', () => removerDoCarrinho(item.produto));
      controles.append(menos, quantidade, mais, remover);
      linha.append(descricao, controles);
      corpo.appendChild(linha);
    }

    corpo.appendChild(elemento('p', 'fw-bold text-end mt-3', `Subtotal: ${formatarPreco(total)}`));
    if (sessionStorage.getItem('jwt')) {
      const finalizar = elemento('button', 'btn btn-success');
      finalizar.type = 'button';
      finalizar.textContent = 'Finalizar pedido';
      finalizar.addEventListener('click', () => finalizarPedido(grupo, finalizar));
      corpo.appendChild(finalizar);
    }
    cartao.appendChild(corpo);
    listaCarrinho.appendChild(cartao);
  }
}

async function finalizarPedido(
  itens: ItemCarrinho[],
  botao: HTMLButtonElement
): Promise<void> {
  botao.disabled = true;
  mensagemCarrinho.textContent = 'Enviando seu pedido...';
  try {
    await apiRequest<Pedido>('/pedidos', {
      method: 'POST',
      body: JSON.stringify({
        itens: itens.map((item) => ({
          produto: item.produto,
          quantidade: item.quantidade,
        })),
      }),
    });
    removerPedidoDoCarrinho(itens.map((item) => item.produto));
    mensagemCarrinho.textContent = `Pedido enviado para ${itens[0].nomeDaBanca}.`;
    await carregarPedidos();
  } catch (erro) {
    mensagemCarrinho.textContent = obterMensagemErro(erro);
    botao.disabled = false;
  }
}

function renderizarPedido(pedido: Pedido, visao: VisaoPedido, mensagem: HTMLElement): HTMLElement {
  const venda = visao === 'venda';
  const cartao = elemento('article', 'card shadow-sm');
  const corpo = elemento('div', 'card-body');
  const topo = elemento('div', 'd-flex flex-wrap justify-content-between gap-2');
  topo.appendChild(elemento(
    'h3',
    'h5 fw-bold',
    venda ? pedido.consumidor?.nome || 'Consumidor' : pedido.feirante?.nome || 'Feirante'
  ));
  topo.appendChild(elemento('span', 'badge text-bg-primary align-self-start', STATUS_PEDIDO[pedido.status]));
  corpo.appendChild(topo);

  const data = new Date(pedido.createdAt);
  corpo.appendChild(elemento(
    'p',
    'small text-secondary',
    `Pedido em ${Number.isNaN(data.getTime()) ? 'data não informada' : data.toLocaleString('pt-BR')}`
  ));

  const listaItens = elemento('ul', 'list-group list-group-flush mb-3');
  for (const item of pedido.itens) {
    listaItens.appendChild(elemento(
      'li',
      'list-group-item px-0',
      `${item.nome} x ${item.quantidade} - ${formatarPreco(item.subtotal)}`
    ));
  }
  corpo.appendChild(listaItens);
  corpo.appendChild(elemento('p', 'fw-bold', `Total: ${formatarPreco(pedido.total)}`));

  if (venda && pedido.consumidor?.whatsapp) {
    const contato = elemento('button', 'btn btn-outline-primary me-2', 'Falar com comprador');
    contato.type = 'button';
    corpo.appendChild(contato);
  }

  const acoes: { status: ProximoStatus; texto: string }[] = [];
  if (venda && pedido.status === 'pendente') {
    acoes.push({ status: 'aceito', texto: 'Aceitar pedido' });
  }
  if (venda && pedido.status === 'aceito') {
    acoes.push({ status: 'concluido', texto: 'Marcar como concluído' });
  }
  if (pedido.status === 'pendente' || (venda && pedido.status === 'aceito')) {
    acoes.push({ status: 'cancelado', texto: 'Cancelar pedido' });
  }

  for (const acao of acoes) {
    const botao = elemento(
      'button',
      acao.status === 'cancelado' ? 'btn btn-outline-danger me-2' : 'btn btn-success me-2',
      acao.texto
    );
    botao.type = 'button';
    botao.addEventListener('click', () => atualizarStatus(pedido, acao.status, botao, mensagem));
    corpo.appendChild(botao);
  }

  cartao.appendChild(corpo);
  return cartao;
}

async function atualizarStatus(
  pedido: Pedido,
  status: ProximoStatus,
  botao: HTMLButtonElement,
  mensagem: HTMLElement
): Promise<void> {
  botao.disabled = true;
  mensagem.textContent = 'Atualizando pedido...';
  try {
    await apiRequest(`/pedidos/${encodeURIComponent(pedido.documentId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await carregarPedidos();
  } catch (erro) {
    mensagem.textContent = obterMensagemErro(erro);
    botao.disabled = false;
  }
}

async function carregarListaPedidos(
  rota: string,
  lista: HTMLElement,
  mensagem: HTMLElement,
  visao: VisaoPedido
): Promise<void> {
  mensagem.textContent = 'Carregando pedidos...';
  try {
    const pedidos = await apiRequest<Pedido[]>(rota);
    lista.replaceChildren();
    const mensagemVazia = visao === 'venda'
      ? 'Você ainda não recebeu pedidos.' : 'Você ainda não fez pedidos.';
    mensagem.textContent = pedidos.length ? '' : mensagemVazia;
    pedidos.forEach((pedido) => lista.appendChild(renderizarPedido(pedido, visao, mensagem)));
  } catch (erro) {
    mensagem.textContent = obterMensagemErro(erro);
  }
}

async function carregarPedidos(): Promise<void> {
  try {
    const conta = await obterMinhaConta();
    const tipo = conta.tipo;
    secaoHistorico.hidden = false;
    secaoRecebidos.hidden = tipo !== 'feirante';
    await carregarListaPedidos('/pedidos?visao=compras', listaPedidos, mensagemPedidos, 'compra');
    if (tipo === 'feirante') {
      await carregarListaPedidos('/pedidos', listaRecebidos, mensagemRecebidos, 'venda');
    }
  } catch (erro) {
    mensagemPedidos.textContent = obterMensagemErro(erro);
  }
}

async function iniciar(): Promise<void> {
  renderizarCarrinho();
  ouvirCarrinho(renderizarCarrinho);
  if (!sessionStorage.getItem('jwt')) {
    secaoHistorico.hidden = true;
    mensagemCarrinho.textContent = obterCarrinho().length
      ? 'Entre na sua conta para finalizar o pedido.'
      : 'Adicione produtos pelo catálogo para começar.';
    return;
  }
  await carregarPedidos();
}

iniciar();
