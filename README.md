# AQUANAUTIX Command Center

Painel de controlo pessoal do João — uma porta de entrada para todo o ecossistema AQUANAUTIX
(app, site, Supabase, GitHub, IAs, redes sociais, afiliação). Ver `docs/` para arquitectura,
estado actual e roadmap.

**Separado por regra do projecto AQUANAUTIX** — código, base de dados e deployment próprios.
Nunca altera nada em produção do AQUANAUTIX.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Supabase (Auth + Postgres) · Vercel

## Desenvolvimento

```bash
npm install
cp .env.local.example .env.local   # preencher com as chaves do Supabase do Command Center
npm run dev
```

## Primeiro acesso

O login é privado — sem registo público. Cria o teu utilizador uma vez em
**Supabase Dashboard → Authentication → Add user** (ver `docs/SETUP.md`).

## Documentação
- [`docs/PROJECT_STATE.md`](docs/PROJECT_STATE.md) — estado actual
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — arquitectura
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — fases seguintes
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — decisões e porquê
- [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) — estado real de cada integração
