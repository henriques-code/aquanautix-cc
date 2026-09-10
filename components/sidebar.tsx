"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Início", icon: "🏠" },
  { href: "/aquanautix", label: "Aquanautix", icon: "🎣" },
  { href: "/ai-hub", label: "AI Hub", icon: "🤖" },
  { href: "/ferramentas", label: "Ferramentas", icon: "🔧" },
  { href: "/redes-sociais", label: "Redes Sociais", icon: "📣" },
  { href: "/automacoes", label: "Automações", icon: "⚙️" },
  { href: "/analytics", label: "Analytics", icon: "📊" },
  { href: "/receita", label: "Receita", icon: "💰" },
  { href: "/tarefas", label: "Tarefas", icon: "✅" },
  { href: "/definicoes", label: "Definições", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-60 md:h-screen md:sticky md:top-0 border-b md:border-b-0 md:border-r border-border bg-surface flex md:flex-col">
      <div className="px-5 py-5 hidden md:block">
        <span className="font-mono-ui text-[11px] tracking-[0.14em] uppercase text-accent">Aquanautix</span>
        <h1 className="font-display text-xl uppercase leading-none mt-1">Command Center</h1>
      </div>
      <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible px-2 md:px-3 py-2 md:py-0 flex-1">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                active ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
