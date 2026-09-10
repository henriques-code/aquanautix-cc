# ARCHITECTURE

Ver o blueprint completo (auditoria §45) publicado em Claude para o detalhe de cada secção. Resumo:

- **UI**: Next.js 16 (App Router) + React 19 + Tailwind CSS v4, sem gestor de estado externo no MVP.
- **Auth/DB**: Supabase próprio do Command Center (`aquanautix-command-center`, região `eu-west-2`) — **nunca** o Supabase de produção do AQUANAUTIX.
- **Integrações**: cada serviço externo tem um *adapter* em `lib/adapters/*` que devolve sempre `{ status, lastCheckedAt, data, error }`. Sem credenciais → `status: "not_configured"`, nunca dados inventados.
- **Segurança**: chaves de API só em variáveis de ambiente / route handlers server-side. RLS restringe todas as tabelas a `auth.uid() = user_id`.
- **Deploy**: Vercel, projecto separado do site AQUANAUTIX (mesma equipa/conta, projecto diferente).
