# Entrega final — Feira Digital de Baturité

## Observação sobre o histórico de commits (Situação do Lucas)

Professor, aqui é o Lucas e o senhor lembra que eu tive dificuldades para fazer commits e enviar as alterações ao repositório da disciplina, por conta disso eu criei outro repositório para realizar o trabalho, então não tem só um commit. vou deixar o link aqui ao lado para o senhor analisar os commits de todos os membros da equipe [repositório](https://github.com/CLKlucas/help-me-alfredo), novamente por isso, o repositório da disciplina ficou com um único commit de entrega, mas na realidade tem mais de um commit.


## Execução do projeto

Execute os comandos a partir da raiz do repositório.

1. Instalar dependências -->

   **npm run setup**

2. (trecho gerado com IA) Na pasta `Projeto final/backend`, copie o conteúdo de `.env.example` para um arquivo chamado `.env`. Use `HOST=127.0.0.1` e `PORT=1337`. Substitua os valores de exemplo das chaves e dos segredos por valores aleatórios locais. Para gerar cada valor, use o comando abaixo. Em `APP_KEYS`, coloque dois valores separados por vírgula -->

   
   **node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"**

3. O Banco está em `Projeto final/backend/.tmp/data.db`

4. Inicie o backend em um terminal --> 

   **npm run dev:backend**
   
5. Em outro terminal, inicie o frontend. O comando compila o TypeScript antes de servir as páginas -->
   
   **npm run dev:frontend**
   

## Acesso para teste

Para testar o site, abra **Criar conta** e cadastre os perfis de demonstração abaixo. Os dados da tabela são exemplos para cadastro local. Use um WhatsApp fictício com DDD, como `85123456789`. Para consumidor, preencha também um endereço fictício. Para feirante, preencha o nome da barraca.

| Tipo de conta | E-mail de exemplo          | Senha de exemplo |
| ------------- | -------------------------- | ---------------- |
| Consumidor    | <consumidor@gmail.com> | 123456789  |
| Feirante      | <feirante@gmail.com>   | 123456789  |

Entre como consumidor para adicionar produtos ao carrinho e acompanhar uma compra. Entre como feirante para gerenciar produtos, consultar os pedidos recebidos ou comprar de outra barraca. Para testar o recebimento de um pedido do início ao fim, cadastre um produto na barraca de teste e compre esse produto com a conta de consumidor.

Para consultar o painel administrativo em uma cópia local, 
o senhor pode utilizar o email:lu@gmail.com e a senha:123456789Ez 

## Uso de inteligência artificial

Utilizamos o ChatGPT Astra 6.1 e Gemini Flash 3.8 para tirar dúvidas, obter exemplos, ajudar na depuração de erros e apoiar a implementação de partes do site. A ideia, a organização inicial e as decisões do projeto foram da equipe. Os integrantes escreveram código, adaptaram sugestões e testaram os fluxos em conjunto.

## Maiores dificuldades encontradas

- **Configurar as permissões em computadores diferentes.** O cadastro falhava quando o banco local ainda não tinha os papéis de consumidor e feirante. Passamos a configurar esses papéis e suas permissões na inicialização do Strapi.
- **Sincronizar o TypeScript com o código executado no navegador.** Uma versão antiga do JavaScript fazia o botão de pedido abrir a página sem colocar o produto no carrinho. Incluímos a compilação na inicialização do frontend.
- **Separar compras de vendas para os feirantes.** Foi preciso permitir que a mesma conta comprasse de outras bancas e gerenciasse os pedidos recebidos pela própria barraca. A página de pedidos passou a mostrar essas operações em áreas distintas, com as permissões correspondentes no backend.

## Tecnologias e bibliotecas utilizadas

- **Backend:** Node.js, Strapi 5, TypeScript, plugin Users & Permissions (autenticação, papéis e permissões), plugin Upload (imagens) e SQLite.
- **Frontend:** HTML5, CSS3/SCSS (Sass), TypeScript, Bootstrap 5 e JavaScript (ES Modules).
- **Ferramentas:** npm scripts, `tsc` (compilador TypeScript) e `sass` (compilação de SCSS para CSS).
