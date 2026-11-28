import { cadastrar } from './auth.js';
import type { DadosCadastro } from './types.js';
import { obterElemento, obterMensagemErro } from './util.js';
import { normalizarWhatsApp, validarCadastro } from './validacao-cadastro.js';

const formulario = obterElemento<HTMLFormElement>('#cadastro-form');
const tipoConta = obterElemento<HTMLSelectElement>('#conta_tipo');
const camposConsumidor = obterElemento<HTMLFieldSetElement>('#campos-consumidor');
const camposFeirante = obterElemento<HTMLFieldSetElement>('#campos-feirante');
const mensagem = obterElemento<HTMLElement>('#mensagem');

function atualizarCampos(): void {
  const feirante = tipoConta.value === 'feirante';
  camposFeirante.hidden = !feirante;
  camposFeirante.disabled = !feirante;
  camposConsumidor.hidden = feirante;
  camposConsumidor.disabled = feirante;
}

tipoConta.addEventListener('change', atualizarCampos);
atualizarCampos();

formulario.addEventListener('submit', async (event: SubmitEvent) => {
  event.preventDefault();

  mensagem.textContent = '';
  if (!formulario.reportValidity()) return;

  const tipo = tipoConta.value as DadosCadastro['tipo'];
  const senha = obterElemento<HTMLInputElement>('#senha').value;
  const confirmarSenha =
    obterElemento<HTMLInputElement>('#confirmar_senha').value;

  if (senha !== confirmarSenha) {
    mensagem.textContent = 'As senhas não coincidem.';
    return;
  }

  const dados: DadosCadastro = {
    tipo,
    nome: obterElemento<HTMLInputElement>('#nome').value.trim(),
    email: obterElemento<HTMLInputElement>('#email').value.trim(),
    password: senha,
    whatsapp: normalizarWhatsApp(obterElemento<HTMLInputElement>('#whatsapp').value),
  };

  if (tipo === 'feirante') {
    dados.nome_da_barraca = obterElemento<HTMLInputElement>(
      '#nome_da_barraca'
    ).value.trim();

    dados.descricao = obterElemento<HTMLTextAreaElement>(
      '#descricao'
    ).value.trim();
  } else {
    dados.endereco = obterElemento<HTMLTextAreaElement>(
      '#endereco'
    ).value.trim();
  }

  const erroValidacao = validarCadastro(dados);
  if (erroValidacao) {
    mensagem.textContent = erroValidacao;
    return;
  }
  mensagem.textContent = 'Realizando cadastro...';

  const botao = obterElemento<HTMLButtonElement>(
    'button[type="submit"]',
    formulario
  );
  botao.disabled = true;

  try {
    await cadastrar(dados);
    sessionStorage.removeItem('jwt');
    sessionStorage.removeItem('usuario');

    mensagem.textContent = 'Cadastro realizado com sucesso!';

    window.location.href = 'login.html?cadastro=sucesso';
  } catch (error) {
    mensagem.textContent = obterMensagemErro(error);
  } finally {
    botao.disabled = false;
  }
});
