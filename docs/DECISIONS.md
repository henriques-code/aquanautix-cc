# DECISIONS

| Data | Decisão | Porquê |
|---|---|---|
| 2026-09-10 | Repositório GitHub `aquanautix-command-center`, separado do repo AQUANAUTIX | Regra de separação total (prompt master §2, confirmada pelo João) |
| 2026-09-10 | Projecto Supabase novo (`aquanautix-command-center`, eu-west-2, free tier) | Nunca misturar com o Supabase de produção do AQUANAUTIX |
| 2026-09-10 | Deploy na Vercel, projecto próprio | Preparado desde o início para produção (§3 da decisão do João) |
| 2026-09-10 | Login privado via Supabase Auth (email/password), sem registo público | Uso pessoal único — §4 da decisão do João |
| 2026-09-10 | Next.js 16 App Router + Tailwind v4, sem gestor de estado externo no MVP | Simplicidade (§44) — React Query chega quando os adapters reais existirem |
| 2026-09-14 | Repositório GitHub renomeado para `aquanautix-cc` (era `aquanautix-command-center`) | Nome antigo ficou preso a um repo fantasma vazio no GitHub que não pôde ser reutilizado; `package.json` actualizado em conjunto |
