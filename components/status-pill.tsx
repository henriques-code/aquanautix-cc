import type { IntegrationStatus } from "@/lib/types";

const STYLES: Record<IntegrationStatus, { label: string; bg: string; fg: string }> = {
  ok: { label: "Ligado", bg: "bg-ok-soft", fg: "text-ok" },
  warn: { label: "Atenção", bg: "bg-warn-soft", fg: "text-warn" },
  error: { label: "Erro", bg: "bg-crit-soft", fg: "text-crit" },
  not_configured: { label: "Não configurado", bg: "bg-off-soft", fg: "text-off" },
};

// Único sítio da app que decide a cor de um estado (prompt master §34).
// Nunca mostrar "ok" sem confirmação real vinda de um adapter.
export function StatusPill({ status, label }: { status: IntegrationStatus; label?: string }) {
  const s = STYLES[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.bg} ${s.fg}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label ?? s.label}
    </span>
  );
}
