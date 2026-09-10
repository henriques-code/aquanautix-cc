// Tipos partilhados do Command Center.
// Regra de verdade (prompt master §34): nunca inventar dados —
// qualquer coisa sem confirmação real fica "not_configured".

export type IntegrationStatus = "ok" | "warn" | "error" | "not_configured";

export interface IntegrationState<T = unknown> {
  provider: string;
  status: IntegrationStatus;
  lastCheckedAt: string | null;
  data: T | null;
  error: string | null;
}

export interface Tool {
  id: string;
  name: string;
  category: "desenvolvimento" | "ia" | "conteudo" | "automacao" | "monetizacao";
  logoSlug: string;
  url: string;
  isFavorite: boolean;
}

export interface Task {
  id: string;
  title: string;
  project: string | null;
  priority: "low" | "normal" | "high";
  status: "todo" | "doing" | "done";
  dueDate: string | null;
  notes: string | null;
}

export interface AppNotification {
  id: string;
  severity: "warn" | "error";
  message: string;
  createdAt: string;
}
