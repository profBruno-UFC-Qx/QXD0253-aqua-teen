import { factories } from '@strapi/strapi';
import type { ProdutoBanco, ProdutoPublico } from '../../../types/api.js';

export function formatarProdutoPublico(produto: ProdutoBanco): ProdutoPublico {
  const { documentId, nome, descricao, preco, disponivel, imagem, feirante } = produto;
  return {
    documentId,
    nome,
    descricao,
    preco,
    disponivel,
    imagem: imagem
      ? { url: imagem.url, alternativeText: imagem.alternativeText }
      : null,
    feirante: feirante
      ? {
          documentId: feirante.documentId,
          nome_da_barraca: feirante.nome_da_barraca,
          whatsapp: feirante.whatsapp,
        }
      : null,
  };
}

export default factories.createCoreService('api::produto.produto');
