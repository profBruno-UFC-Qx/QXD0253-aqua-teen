export function obterElemento<T extends Element>(
  seletor: string,
  raiz: ParentNode = document
): T {
  const elemento = raiz.querySelector<T>(seletor);

  if (!elemento) {
    throw new Error(`Elemento não encontrado: ${seletor}`);
  }

  return elemento;
}

export function obterMensagemErro(erro: unknown): string {
  if (erro instanceof Error) {
    return erro.message;
  }

  return 'Não foi possível realizar a operação.';
}

export function formatarPreco(valor: number | string): string {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
