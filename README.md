Task Manager - Web II
Equipe

Fabio Ariel Vieira Bezerra

Rafael Barbosa Ramos

Kauã Santos Costa

Descrição

Um gerenciador de tarefas moderno e intuitivo que permite aos usuários criar, organizar, atualizar e deletar suas tarefas de forma eficiente.
O sistema conta com autenticação segura de usuários e persistência de dados em banco NoSQL.
Ideal para organizar projetos pessoais, estudos e trabalho do dia a dia.

Tecnologias

Next.js 16+ (App Router)

MongoDB Atlas & Mongoose

NextUI (HeroUI) & Tailwind CSS

NextAuth.js v5

TypeScript

Funcionalidades

 Cadastro e Login de Usuários

 CRUD Completo de Tarefas (Create, Read, Update, Delete)

 Sistema de Prioridades (Baixa, Média, Alta)

 Marcar Tarefas como Concluídas

 Filtrar Tarefas (Todas, Ativas, Concluídas)

 Autenticação Segura com NextAuth.js

 Proteção de Rotas (Acesso apenas autenticado)

 Interface Responsiva (Mobile e Desktop)

 Loading States

 Tratamento de Erros

 Dark Mode Support

Requisitos Atendidos

✅ Backend & Banco de Dados – Conexão com MongoDB Atlas, Schemas com Mongoose e CRUD funcional (3.0 pontos)

✅ Autenticação & Segurança – Login/Registro funcional e proteção de rotas (2.0 pontos)

✅ Frontend & UI – Componentes HeroUI com Tailwind, responsividade e loading states (2.0 pontos)

✅ Recursos Next.js – Server/Client Components, App Router, metadata dinâmico (1.5 pontos)

✅ Deploy & Boas Práticas – Deploy na Vercel, código limpo, try/catch, README (1.5 pontos)

Configuração
Pré-requisitos

Node.js 18+

Conta no MongoDB Atlas

Git instalado

Instruções para rodar localmente
1. Clone o repositório
git clone https://github.com/seu-usuario/task-manager.git
cd task-manager

2. Configure o arquivo .env.local

Obtenha a string de conexão do MongoDB Atlas e gere a chave secreta:

openssl rand -base64 32


Exemplo do arquivo:

MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/tarefas
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=sua_chave_gerada_aqui

3. Instale as dependências
npm install

4. Inicie o servidor de desenvolvimento
npm run dev

5. Abra no navegador

http://localhost:3000

Estrutura de Pastas
app/
├── (auth)/
│   ├── login/
│   ├── signup/
│   └── layout.tsx
├── api/
│   └── auth/ & tasks/
├── dashboard/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── loading.tsx
│   └── not-found.tsx
├── actions/
│   └── auth.ts
├── page.tsx
├── layout.tsx
└── globals.css

components/
├── layout/
│   └── header.tsx
├── tasks/
│   ├── task-list.tsx
│   ├── task-form.tsx
│   └── task-item.tsx
└── ui/

lib/
├── db.ts
└── models.ts

Fluxo de Autenticação

Usuário acessa a aplicação

Redirecionamento para login se não autenticado

Cadastro ou login

NextAuth.js cria sessão segura

Acesso ao dashboard protegido

Operações de tarefas vinculadas ao usuário

Tratamento de Erros

Try/Catch em todas as rotas de API

Validação de entrada em formulários

Mensagens de erro amigáveis

Logs de erro no servidor
