import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage">{eyebrow}</p>
        <h1 className="mt-2 font-heading text-3xl font-bold md:text-4xl">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-sm text-cream/60">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-cream/10 bg-charcoal/70 backdrop-blur-sm", className)}>
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  accent = "cream",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  accent?: "cream" | "sage" | "terracotta";
}) {
  return (
    <Panel className="p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">{label}</p>
      <p
        className={cn(
          "mt-3 font-heading text-4xl font-bold",
          accent === "sage" && "text-sage",
          accent === "terracotta" && "text-terracotta"
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-cream/45">{hint}</p> : null}
    </Panel>
  );
}

const STATUS_STYLES: Record<string, string> = {
  new: "border-terracotta/40 bg-terracotta/10 text-terracotta-light",
  contacted: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  qualified: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  won: "border-sage/40 bg-sage/10 text-sage",
  lost: "border-cream/15 bg-cream/5 text-cream/50",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider",
        STATUS_STYLES[status] ?? STATUS_STYLES.lost
      )}
    >
      {status}
    </span>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="mb-4 h-10 w-10 rounded-full border border-dashed border-cream/20" aria-hidden="true" />
      <p className="font-heading text-lg font-semibold">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-cream/50">{description}</p>
    </div>
  );
}

export function Notice({ tone = "warning", children }: { tone?: "warning" | "info"; children: ReactNode }) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-xl border px-4 py-3 text-sm",
        tone === "warning"
          ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
          : "border-sage/30 bg-sage/10 text-sage-light"
      )}
    >
      {children}
    </div>
  );
}

export function formatDate(iso: string, withTime = false) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "–";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}
