import { BrandBadge } from "@/components/brand-badge";
import { StatusPill } from "@/components/status-pill";

const IAS_WEB = [
  { slug: "claude", name: "Claude", url: "https://claude.ai" },
  { slug: "openai", name: "ChatGPT", url: "https://chat.openai.com" },
  { slug: "gemini", name: "Gemini", url: "https://gemini.google.com" },
  { slug: "perplexity", name: "Perplexity", url: "https://www.perplexity.ai" },
  { slug: "grok", name: "Grok", url: "https://grok.com" },
  { slug: "copilot", name: "Copilot", url: "https://copilot.microsoft.com" },
];

const IAS_INTEGRADAS = [
  { slug: "openai", name: "OpenAI API" },
  { slug: "claude", name: "Anthropic API" },
  { slug: "gemini", name: "Google API" },
  { slug: "openrouter", name: "OpenRouter" },
  { slug: "groq", name: "Groq" },
];

const FREE_AI = [
  { slug: "openrouter", name: "OpenRouter Free", tier: "Free Tier" },
  { slug: "ollama", name: "Ollama (local)", tier: "Local" },
];

export default function AiHubPage() {
  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <div>
        <span className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-accent">§10–17</span>
        <h1 className="font-display text-3xl uppercase mt-1">AI Hub</h1>
        <p className="text-sm text-muted mt-1 max-w-xl">
          Acesso rápido às IAs que usas — não é um chat unificado. Cada cartão abre o serviço oficial.
        </p>
      </div>

      <section>
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Cursor</h2>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <BrandBadge slug="cursor" name="Cursor" />
            <div>
              <p className="font-medium text-sm">Cursor</p>
              <p className="text-xs text-muted">Modelos usados: Composer · Claude Sonnet · outros (configurável)</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a href="cursor://" className="text-xs font-medium rounded-lg border border-border px-3 py-1.5 hover:bg-surface-2">Abrir Cursor</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-xs font-medium rounded-lg bg-accent text-white px-3 py-1.5">Abrir projecto</a>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">IAs Web</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {IAS_WEB.map((ia) => (
            <a
              key={ia.slug}
              href={ia.url}
              target="_blank"
              rel="noreferrer"
              className="bg-surface border border-border rounded-xl p-4 flex items-center gap-3 hover:border-accent transition-colors"
            >
              <BrandBadge slug={ia.slug} name={ia.name} />
              <div className="min-w-0">
                <p className="font-medium text-sm truncate">{ia.name}</p>
                <p className="text-xs text-accent">Abrir ↗</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">IAs integradas (API)</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {IAS_INTEGRADAS.map((ia) => (
            <div key={ia.slug} className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <BrandBadge slug={ia.slug} name={ia.name} />
                <p className="font-medium text-sm truncate">{ia.name}</p>
              </div>
              <StatusPill status="not_configured" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-mono-ui text-[11px] tracking-[0.1em] uppercase text-muted mb-3">Free AI</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {FREE_AI.map((ia) => (
            <div key={ia.slug} className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BrandBadge slug={ia.slug} name={ia.name} />
                <p className="font-medium text-sm">{ia.name}</p>
              </div>
              <span className="text-xs font-mono-ui font-semibold text-accent bg-accent-soft rounded-full px-2.5 py-1">{ia.tier}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted mt-3">
          Ollama nunca é assumido presente — o Command Center só o marca como disponível depois de confirmar resposta local.
        </p>
      </section>
    </div>
  );
}
