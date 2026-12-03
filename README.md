# Portfólio — Pedro Luna

Site de uma página em React + Vite + Tailwind CSS, com formulário de contato
atendido por uma função serverless em Python (`api/contact.py`) que envia o
e-mail pelo [Resend](https://resend.com).

## Rodar localmente

```bash
npm install
npm run dev          # só o frontend: o formulário não envia neste modo
```

Para testar o formulário junto com a função Python:

```bash
copy .env.example .env.local    # preencha as duas variáveis
npx vercel dev
```

Testes da função (não acessam a rede):

```bash
uv run --no-project --with pytest --with "resend>=2,<3" python -m pytest tests/
```

## Publicar no Vercel

1. **Resend:** crie a conta **com o mesmo e-mail que vai receber as mensagens**
   e gere uma API key. Sem domínio próprio verificado, o remetente
   `onboarding@resend.dev` só entrega no e-mail dono da conta.
2. **GitHub:** crie um repositório vazio e envie este projeto:

   ```bash
   git init -b main
   git add .
   git commit -m "Portfólio"
   git remote add origin https://github.com/LussanPH/portfolio.git
   git push -u origin main
   ```

3. **Vercel:** *Add New → Project*, importe o repositório e mantenha o preset Vite.
4. Em *Environment Variables*, configure:

   | Variável           | Valor                          |
   | ------------------ | ------------------------------ |
   | `RESEND_API_KEY`   | a API key do Resend            |
   | `CONTACT_TO_EMAIL` | o e-mail que recebe os contatos |

5. Faça o deploy e envie uma mensagem de teste pelo site. Se não chegar, veja
   o spam e depois os logs da função `api/contact` no painel do Vercel.

Cada push na `main` gera um novo deploy. Se mudar uma variável de ambiente,
faça um redeploy para ela valer.

## Atualizar o conteúdo

| O que mudar                      | Arquivo                       |
| -------------------------------- | ----------------------------- |
| Nome, resumo, formação, links    | `src/data/profile.js`         |
| Projetos                         | `src/data/projects.js`        |
| Habilidades                      | `src/data/skills.js`          |
| Experiência                      | `src/data/experience.js`      |
| Textos de interface (PT / EN)    | `src/i18n/pt.js`, `en.js`     |
| Cores                            | variáveis no `src/index.css`  |
| Currículo para download          | `public/cv-pedro-luna.pdf`    |

Depois de criar o repositório, preencha `links.siteSource` em
`src/data/profile.js` para o rodapé mostrar o link do código.

As regras de validação do formulário existem em dois lugares
(`src/lib/validate.js` e `api/contact.py`): altere os dois juntos.

## Proteção contra spam

O formulário tem um campo invisível (honeypot), um tempo mínimo de
preenchimento e aceita apenas JSON. Não há limite de requisições por IP; se
aparecer abuso, ative uma regra de *rate limit* no Firewall do Vercel para
`/api/contact`.
