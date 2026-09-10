# SETUP

## 1. Variáveis de ambiente
Copia `.env.local.example` para `.env.local` e preenche com os dados do projecto Supabase
`aquanautix-command-center` (Project Settings → API, no dashboard do Supabase).

## 2. Criar o teu utilizador (login privado, sem registo público)
No Supabase Dashboard do projecto `aquanautix-command-center`:
1. **Authentication → Users → Add user**
2. Preenche o teu email e uma password
3. Marca **Auto Confirm User**

Esse é o único utilizador que consegue entrar — não há ecrã de registo na aplicação.

## 3. Correr localmente
```bash
npm install
npm run dev
```
Abre `http://localhost:3000` — deve redireccionar para `/login`.

## 4. Publicar no GitHub
```bash
git remote add origin https://github.com/<a-tua-conta>/aquanautix-command-center.git
git add -A
git commit -m "feat: initialize command center"
git push -u origin main
```

## 5. Deploy na Vercel
Importar o repositório em vercel.com/new (ou ligar via MCP), e definir as duas variáveis de
ambiente (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) nas definições do projecto.
