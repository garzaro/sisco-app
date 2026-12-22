# Sisco App

Frontend web do Sisco, sistema de gestão escolar. É uma aplicação React 19 + Vite 7 que consome exclusivamente a API REST do projeto Sisco Backend (Spring Boot).

O Sisco App cuida da apresentação, navegação, interação, autenticação junto à API e preferências de interface, como o tema. Regras de negócio, persistência, validação definitiva, autorização e geração de tokens pertencem ao backend.

## Pré-requisitos

- Node.js e npm instalados.

## Comandos

| Comando | Efeito |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento na porta 3000. |
| `npm run build` | Gera o build de produção em `dist/`. |
| `npm run lint` | Executa o ESLint no projeto. |
| `npm run preview` | Serve localmente o build de produção. |

Não há script de testes nem checagem de tipos configurados.

## Organização

- `src/main/` — bootstrap da aplicação.
- `src/routes/` — rotas públicas e protegidas.
- `src/layout/` — layouts público e privado; ambos usam o mesmo Header.
- `src/pages/` — telas da aplicação.
- `src/components/` — componentes de interface, formulários e utilitários visuais.
- `src/app/` — cliente HTTP e serviços de integração com a API.
- `src/auth/` — contexto e provedor de autenticação.
- `src/contexts/` e `src/hooks/` — estado global e hooks, incluindo o tema.
- `styles/` — tokens e estilos globais do Tailwind CSS v4.

A comunicação com a API usa a instância do Axios em `src/app/api/db-connection.js` e os serviços em `src/app/service/`. Componentes de interface não fazem requisições diretas.

## Documentação

- [Tecnologias do projeto](docs/tecnologias/README.md) — dependências, versões, uso e fichas por tecnologia.
- [Gerenciamento de tema](docs/tema.md) — preferência, tema efetivo, persistência e fluxo de aplicação.

Requisitos e decisões são mantidos no OpenSpec: `openspec/specs/` e `openspec/changes/`. Toda alteração passa pelo fluxo OpenSpec descrito em `AGENTS.md`.
