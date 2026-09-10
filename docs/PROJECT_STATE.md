# PROJECT_STATE

> Formato simples, legível por Cursor, Composer, Claude, Gemini e outros agentes AI (prompt master §6).

**Estado geral:** 🟡 MVP em construção — fase 1 (repositório, estrutura, autenticação, dashboard, AI Hub)
**Versão:** 0.1.0
**Último deployment:** ainda não publicado

## Funcionalidades concluídas
- Scaffold Next.js 16 + TypeScript + Tailwind CSS v4
- Supabase (projecto `aquanautix-command-center`, separado do AQUANAUTIX de produção) — schema inicial com RLS
- Autenticação privada (Supabase Auth, email/password, sem registo público)
- Layout base — sidebar com os 10 itens do menu (§8)
- Homepage — saudação, estado geral, Atenção, Favoritos, Actividade recente, Métricas (§7)
- AI Hub — IAs Web, IAs integradas (estado), Free AI, cartão Cursor (§10–17)

## Em desenvolvimento
- Página Aquanautix (App/Site/Supabase/Vision/Monetização) — §9
- Ferramentas + sistema de logos reais — §6, §20
- Redes Sociais, Automações, Analytics, Receita, Tarefas — §18, §23–26
- Pesquisa global Ctrl+K — §22
- Adapters de integração reais (GitHub, Vercel, Supabase management API) — §5

## Problemas conhecidos
- Logos das marcas ainda são placeholders com iniciais (`BrandBadge`) — falta importar SVGs oficiais para `/public/brands`
- Conta de login ainda não criada manualmente no Supabase Dashboard

## Último commit
(por preencher após o primeiro push)

## Próxima tarefa
Criar a conta de login (Supabase Dashboard → Authentication → Add user) e fazer o primeiro deploy de pré-visualização na Vercel.

## Bloqueios
Nenhum.
