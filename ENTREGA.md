# :package: Entrega Final

## :computer: Como executar o projeto

Node.js 22 (ou superior) e npm 9+. Na raiz do repositório, execute `npm run setup` para instalar as dependências. Copie `Projeto final/backend/.env.example` para `Projeto final/backend/.env` e substitua os segredos por valores locais — gere cada valor com `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` e, em `APP_KEYS`, use dois valores separados por vírgula. Inicie o backend com `npm run dev:backend` e, em outro terminal, o frontend com `npm run dev:frontend`. Consulte o README para as permissões.

## :key: Credenciais de acesso para teste

Contas de demonstração já presentes no banco local (`Projeto final/backend/.tmp/data.db`):

| Tipo de conta | E-mail | Senha |
| --- | --- | --- |
| Consumidor | consumidor@gmail.com | 123456789 |
| Feirante | feirante@gmail.com | 123456789 |
| Administrador (painel Strapi) | lu@gmail.com | 123456789Ez |

O administrador do painel Strapi (`/admin`) também é criado na primeira execução. Além das contas acima, é possível cadastrar consumidor e feirante pela tela de cadastro.

## :rocket: Comandos rápidos para subir o projeto

```bash
./feira-digital-up      # sobe backend (Strapi 1337) + frontend (8000) + banco SQLite
./feira-digital-down    # desliga tudo (o banco é preservado)
feira-digital-up --status   # ver o que está rodando
feira-digital-up --logs     # acompanhar os logs
```

Depois de subir: site em `http://127.0.0.1:8000/html/inicio.html`, painel Strapi em `http://localhost:1337/admin`.

## :robot: Uso de ferramentas de Inteligência Artificial

Utilizamos o ChatGPT Astra 6.1 e o Gemini Flash 3.8 para tirar dúvidas, obter exemplos, ajudar na depuração de erros e apoiar a implementação de partes do site. A ideia, a organização inicial e as decisões do projeto foram da equipe, que escreveu o código, adaptou as sugestões e testou os fluxos em conjunto.

## :construction: Maiores dificuldades encontradas

- **Configurar as permissões em computadores diferentes.** O cadastro falhava enquanto o banco local ainda não tinha os papéis de consumidor e feirante; passamos a criar esses papéis e suas permissões na inicialização do Strapi.
- **Sincronizar o TypeScript com o código executado no navegador.** Incluímos a compilação do TypeScript na inicialização do frontend.
- **Separar compras de vendas para os feirantes.** A página de pedidos passou a exibir essas operações em áreas distintas, com as permissões correspondentes no backend.

## :warning: Limitações conhecidas

Não há pagamento online. A moderação de publicação é feita no painel Strapi. Para produção, recomenda-se migrar o JWT transitório para cookie HttpOnly por BFF.

<!-- kit:fim-secoes-genericas -->

## :desktop_computer: Tecnologias e bibliotecas utilizadas

- **Backend:** Node.js, Strapi 5, TypeScript, plugin Users & Permissions (autenticação, papéis e permissões), plugin Upload (imagens) e SQLite.
- **Frontend:** HTML5, CSS3/SCSS (Sass), TypeScript, Bootstrap 5 e JavaScript (ES Modules).
- **Ferramentas:** npm scripts, `tsc` (compilador TypeScript) e `sass` (compilação de SCSS para CSS).
