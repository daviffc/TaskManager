# Task Manager

Gerenciador de tarefas estilo Kanban, construído como projeto de portfólio com foco em aprendizado profundo — cada decisão de arquitetura foi entendida antes de ser implementada.

## Funcionalidades

- Board Kanban com drag-and-drop entre colunas
- Autenticação por email/senha e login com Google
- Integração com Google Calendar (visualização de eventos futuros)
- Cores customizáveis por tarefa
- Tema claro e escuro (paleta Dracula)

## Stack

Next.js 16 · TypeScript · Tailwind CSS 4 · Prisma · PostgreSQL (Neon) · NextAuth.js v5 · @dnd-kit

## Rodando localmente

```bash
npm install
# configure as variáveis de ambiente (veja abaixo)
npx prisma migrate dev
npm run dev
```

## Variáveis de ambiente necessárias

```
DATABASE_URL=
AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```