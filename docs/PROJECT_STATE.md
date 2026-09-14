# PROJECT_STATE

> Formato simples, legível por Cursor, Composer, Claude, Gemini e outros agentes AI (prompt master §6).

**Estado geral:** 🟢 Fase 2A concluída e validada — infraestrutura, autenticação e deployment de produção operacionais
**Versão:** 0.1.0
**Último deployment:** https://aquanautix-cc.vercel.app — READY (produção), commit `c491b36`

## Funcionalidades concluídas
- Scaffold Next.js 16 + TypeScript + Tailwind CSS v4
- Supabase (projecto `aquanautix-command-center`, separado do AQUANAUTIX de produção) — schema inicial com RLS
- Autenticação privada (Supabase Auth, email/password, sem registo público)
- Layout base — sidebar com os 10 itens do menu (§8)
- Homepage — saudação, estado geral, Atenção, Favoritos, Actividade recente, Métricas (§7)
- AI Hub — IAs Web, IAs integradas (estado), Free AI, cartão Cursor (§10–17)
- **Fase 2A — Infraestrutura e Segurança:**
  - `.env.local` configurado apenas com chaves públicas (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
  - Projecto Vercel `aquanautix-cc` criado e ligado ao team `joaopaulojesushenriques-3849s-projects`
  - Variáveis de ambiente definidas nos 3 ambientes (Production / Preview / Development)
  - Repositório GitHub `henriques-code/aquanautix-cc` ligado ao projecto Vercel — deploy automático em cada push
  - Deploy de produção validado: `/` redirecciona correctamente para `/login` (307), `/login` responde 200
  - Login, persistência de sessão (refresh) e logout testados manualmente em produção — todos a funcionar
  - Conta de acesso (`aquanautixsapp@gmail.com`) criada e verificada no Supabase Auth

## Em desenvolvimento
- Página Aquanautix (App/Site/Supabase/Vision/Monetização) — §9
- Ferramentas + sistema de logos reais — §6, §20
- Redes Sociais, Automações, Analytics, Receita, Tarefas — §18, §23–26
- Pesquisa global Ctrl+K — §22
- Adapters de integração reais (GitHub, Vercel, Supabase management API) — §5
- **Fase 2B — AQUANAUTIX Data Bridge** (arquitectura aprovada, implementação ainda não iniciada)

## Problemas conhecidos
- Logos das marcas ainda são placeholders com iniciais (`BrandBadge`) — falta importar SVGs oficiais para `/public/brands`
- Login e dashboard estão com tema claro — ainda não aplicam a paleta oficial "Midnight Deep Sea" (fundo `#000814`, cyan `#00F5FF`, verde `#39FF14`, teal `#2FE6C8`, amber `#F3C64D`, Orbitron nos títulos)

## Último commit
`c491b36` — chore: rename package to aquanautix-cc, registar decisão no DECISIONS

## Próxima tarefa
Escolher entre: (a) implementar Fase 2B — ponte de dados AQUANAUTIX server-side; (b) aplicar o tema Midnight Deep Sea ao login/dashboard; (c) avançar para Fase 3 (páginas da sidebar ainda vazias)

## Bloqueios
Nenhum.
