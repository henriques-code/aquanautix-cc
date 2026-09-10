import { createClient } from "@/lib/supabase/server";
import { StatusPill } from "@/components/status-pill";
import type { IntegrationStatus } from "@/lib/types";

function greeting(hour: number) {
  if (hour < 12) return "Bom dia";
  if (hour < 20) return "Boa tarde";
  return "Boa noite";
}

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const firstName = (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0] ?? "João";
  const now = new Date();
  const dateLabel = now.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" });

  // Leitura real — sem utilizador autenticado ou tabelas vazias, tudo fica "not_configured" (§34).
  const [{ data: integrations }, { data: notifications }, { data: favorites }] = await Promise.all([
    supabase.from("integrations").select("provider,status"),
    supabase.from("notifications").select("id,message,severity").is("resolved_at", null).order("created_at", { ascending: false }).limit(5),
    supabase
      .from("favorites")
      .select("id, tools ( name, url, category )")
      .order("position", { ascending: true })
      .limit(8),
  ]);

  const overallStatus: IntegrationStatus =
    integrations && integrations.some((i) => i.status === "error")
      ? "error"
      : integrations && integrations.some((i) => i.status === "warn")
        ? "warn"
        : integrations && integrations.length > 0
          ? "ok"
          : "not_configured";

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div>
        <p className="text-sm text-muted capitalize">{dateLabel}</p>
        <h1 className="font-display text-3xl md:text-4xl uppercase mt-1">
          {greeting(now.getHours())}, {firstName.toUpperCase()}
        </h1>
      </div>

      <section className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <span className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted">Aquanautix</span>
          <p className="font-display text-xl uppercase mt-0.5">Ecossistema</p>
        </div>
        <StatusPill status={overallStatus} />
      </section>

      <section className="bg-surface border border-border rounded-xl p-5">
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Atenção</h2>
        {notifications && notifications.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {notifications.map((n) => (
              <li key={n.id} className="flex items-center gap-2 text-sm">
                <StatusPill status={n.severity === "error" ? "error" : "warn"} />
                <span>{n.message}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Sem problemas reportados. Sem integrações configuradas ainda para monitorizar.</p>
        )}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="bg-surface border border-border rounded-xl p-5">
          <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Favoritos</h2>
          {favorites && favorites.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {favorites.map((f) => (
                <li key={f.id} className="text-sm">{JSON.stringify(f.tools)}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Ainda sem favoritos — marca ferramentas em ⭐ para aparecerem aqui.</p>
          )}
        </section>

        <section className="bg-surface border border-border rounded-xl p-5">
          <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Actividade recente</h2>
          <p className="text-sm text-muted">Sem actividade registada ainda.</p>
        </section>
      </div>

      <section className="bg-surface border border-border rounded-xl p-5">
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Métricas principais</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Utilizadores", "Downloads", "Seguidores", "Receita"].map((label) => (
            <div key={label}>
              <p className="text-2xl font-display">N/A</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
