# Feira Digital de Baturité

Plataforma web para divulgação e comercialização de produtos de feirantes e pequenos produtores locais de Baturité (CE). Permite o cadastro e gerenciamento de produtos, consulta de um catálogo público e realização/gerenciamento de pedidos, aproximando comerciantes e consumidores.

## Tecnologias

**Backend**

- Node.js (>= 22)
- [Strapi 5](https://strapi.io) (framework de API headless)
- TypeScript
- Plugin Users & Permissions (autenticação, papéis e permissões)
- Plugin Upload (imagens de produtos e da banca)
- SQLite (banco local via `better-sqlite3`)

**Frontend**

- HTML5, CSS3/SCSS (Sass)
- TypeScript
- [Bootstrap 5](https://getbootstrap.com)
- JavaScript (ES Modules), sem framework de SPA

**Ferramentas**

- npm scripts
- `tsc` (compilador TypeScript)
- `sass` (compilação de SCSS para CSS)

## Pré-requisitos

- Node.js **22** (o backend exige `>= 22.0.0`)
- npm 9+

## Como executar

Execute os comandos a partir da raiz do repositório.

1. Instale as dependências do frontend e do backend:

   ```bash
   npm run setup
   ```

2. Configure o backend. Copie `Projeto final/backend/.env.example` para `Projeto final/backend/.env` e substitua os segredos por valores aleatórios locais. Para gerar cada valor:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

   Em `APP_KEYS`, use dois valores separados por vírgula. Mantenha `HOST=0.0.0.0` e `PORT=1337`.

3. Inicie o backend em um terminal:

   ```bash
   npm run dev:backend
   ```

4. Em outro terminal, inicie o frontend (compila o TypeScript antes de servir):

   ```bash
   npm run dev:frontend
   ```

5. Acesse o site em <http://127.0.0.1:8000/html/inicio.html> e o painel administrativo do Strapi em <http://localhost:1337/admin>.

> O frontend é um site estático servido por `python3 -m http.server` (somente servidor de arquivos; não há código Python no projeto). Em produção, basta hospedar a pasta `Projeto final/src` em qualquer servidor estático (Nginx, Vercel, etc.).

## Tipos de usuário e permissões

| Papel | O que pode fazer |
| --- | --- |
| **Visitante (não autenticado)** | Ver o catálogo público, consultar produtos e feirantes, adicionar itens ao carrinho. |
| **Consumidor** | Criar conta e entrar, pesquisar produtos, fazer pedidos, acompanhar/cancelar os próprios pedidos e editar o próprio perfil. |
| **Feirante** | Criar conta e entrar, gerenciar perfil e foto da banca, cadastrar/editar/excluir produtos, gerenciar preço e disponibilidade, e gerenciar os pedidos recebidos (aceitar, concluir, cancelar). Também pode comprar de outras bancas. |
| **Administrador** | Gerenciar usuários, feirantes, produtos e informações da plataforma pelo painel Strapi (`/admin`). |

Os papéis `Consumidor` e `Feirante` e suas permissões são criados automaticamente na inicialização do backend (`Projeto final/backend/src/bootstrap/setup.ts`).

## Estrutura do projeto

```
.
├── Entrega.md                    # Documento de entrega da disciplina
├── package.json                  # Scripts de orquestração (setup, dev, build)
└── Projeto final/
    ├── backend/                  # Aplicação Strapi 5 (API REST)
    │   ├── src/api/              # Content-types e controladores (consumidor, feirante, produto, pedido, cadastro, perfil)
    │   ├── src/bootstrap/        # Criação automática de papéis/permissões
    │   ├── config/               # Configurações (banco, plugins, middlewares, servidor)
    │   └── .tmp/data.db          # Banco SQLite local
    └── src/                      # Frontend estático
        ├── html/                 # Páginas
        ├── ts/                   # Código TypeScript (compilado para js/)
        ├── js/                   # Saída compilada
        ├── scss/                 # Estilos fonte
        ├── css/                  # CSS compilado
        └── img/                  # Imagens
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run setup` | Instala as dependências do frontend e do backend |
| `npm run dev:backend` | Inicia o Strapi em modo de desenvolvimento |
| `npm run dev:frontend` | Compila o TypeScript e serve o frontend em `:8000` |
| `npm run build` | Compila frontend e backend |
| `npm run typecheck` | Verifica os tipos do frontend e do backend |
| `npm run compilar-css` | Recompila o SCSS para CSS |

## Testes de demonstração

Não há credenciais fixas ou segredos versionados. Abra **Criar conta** e cadastre os perfis desejados:

| Tipo de conta | E-mail de exemplo | Senha de exemplo |
| --- | --- | --- |
| Consumidor | `consumidor@gmail.com` | `123456789` |
| Feirante | `feirante@gmail.com` | `123456789` |

- Entre como **consumidor** para adicionar produtos ao carrinho e acompanhar uma compra.
- Entre como **feirante** para gerenciar produtos, consultar pedidos recebidos ou comprar de outra barraca.
- O administrador do Strapi é criado na primeira execução em `/admin`.
