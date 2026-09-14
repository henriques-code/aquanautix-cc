# DECISIONS

| Data | Decisão | Porquê |
|---|---|---|
| 2026-09-10 | Repositório GitHub `aquanautix-command-center`, separado do repo AQUANAUTIX | Regra de separação total (prompt master §2, confirmada pelo João) |
| 2026-09-10 | Projecto Supabase novo (`aquanautix-command-center`, eu-west-2, free tier) | Nunca misturar com o Supabase de produção do AQUANAUTIX |
| 2026-09-10 | Deploy na Vercel, projecto próprio | Preparado desde o início para produção (§3 da decisão do João) |
| 2026-09-10 | Login privado via Supabase Auth (email/password), sem registo público | Uso pessoal único — §4 da decisão do João |
| 2026-09-10 | Next.js 16 App Router + Tailwind v4, sem gestor de estado externo no MVP | Simplicidade (§44) — React Query chega quando os adapters reais existirem |
| 2026-09-14 | Repositório GitHub renomeado para `aquanautix-cc` (era `aquanautix-command-center`) | Nome antigo ficou preso a um repo fantasma vazio no GitHub que não pôde ser reutilizado; `package.json` actualizado em conjunto |
| 2026-09-14 | Fase 2A autorizada e executada: `.env.local` só com chaves públicas, projecto Vercel `aquanautix-cc` criado via CLI (MCP directo devolveu 403), env vars definidas nos 3 ambientes, GitHub ligado à Vercel | Autorização explícita do João, pontos 1 e 2 da Fase 2A |
| 2026-09-14 | Fase 2B (ponte AQUANAUTIX): nomenclatura de chaves actualizada de `service_role` para `AQUANAUTIX_SUPABASE_PUBLISHABLE_KEY` / `AQUANAUTIX_SUPABASE_SECRET_KEY` | Supabase está a descontinuar as chaves legacy `anon`/`service_role` até final de 2026; correcção pedida pelo João |
| 2026-09-14 | Password da conta de acesso (`aquanautixsapp@gmail.com`) redefinida directamente via SQL (`crypt()`/`gen_salt('bf')`) | App ainda não tem rota `/auth/callback` ou `/reset-password`, por isso os fluxos nativos de recovery/magic link do Supabase não funcionariam; autorizado pelo João |
