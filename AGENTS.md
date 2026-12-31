# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), site de conteúdo para quem trabalha com programação e tecnologia. Projeto feito para o curso.dev, implementado com agentes de IA.

## Stack

- Node.js 26 (fixado em `engines` no `package.json`, usado pelo CI, e no `.nvmrc`, que o `.devcontainer` define como padrão do nvm ao criar o Codespace)
- Next.js (App Router)
- React
- JavaScript (sem TypeScript)
- npm
- PostgreSQL 19.0 (local, via Docker)

## Comandos

- `npm install`: instala as dependências
- `docker compose up -d --wait`: sobe o banco local (credenciais em `.env.development`)
- `docker compose down`: desliga o banco, mantendo os dados
- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: sobe o banco, faz o build, sobe o servidor, roda os testes com o Vitest e desliga o servidor (o banco continua ligado)
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

## Testes

- Toda rota precisa de um teste E2E, que faz requisições HTTP ao servidor de verdade e usa o banco de verdade, sem mocks. Os testes ficam em `tests/`, no mesmo caminho da rota (`app/api/v1/status/route.js` → `tests/api/v1/status.test.js`).

## Fluxo de trabalho

- Siga o GitHub Flow: nunca faça commit direto na `main`. Toda mudança é feita em uma branch própria e entra por Pull Request.
- Sempre crie a branch a partir da `main` atualizada (`git switch main && git pull --ff-only && git switch -c <nome-da-branch>`).
- Depois do merge, apague a branch local e a remota.
