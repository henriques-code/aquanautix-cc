"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<{ error: string | null }, FormData>(signIn, { error: null });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="font-mono-ui text-xs tracking-[0.14em] uppercase text-accent">
            Acesso privado
          </span>
          <h1 className="font-display text-4xl uppercase mt-2 mb-1">Command Center</h1>
          <p className="text-muted text-sm">AQUANAUTIX · painel pessoal do João</p>
        </div>

        <form action={formAction} className="bg-surface border border-border rounded-xl p-6 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-medium text-muted">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-medium text-muted">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {state.error && (
            <p role="alert" className="text-sm text-crit bg-crit-soft rounded-lg px-3 py-2">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-lg bg-accent text-white font-medium text-sm py-2.5 disabled:opacity-60 transition-opacity"
          >
            {pending ? "A entrar…" : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          Sem registo público — conta criada manualmente no Supabase.
        </p>
      </div>
    </div>
  );
}
