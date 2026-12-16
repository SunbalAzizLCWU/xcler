"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type AuthState = "checking" | "signed-out" | "signed-in" | "not-configured";

const ICONS: Record<string, ReactNode> = {
  dashboard: (
    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
  ),
  leads: (
    <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  ),
  blogs: (
    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
  ),
  external: <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7zM19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7z" />,
  logout: <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 00-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />,
};

function Icon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4 shrink-0", className)}>
      {ICONS[name]}
    </svg>
  );
}

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/leads", label: "Leads", icon: "leads" },
  { href: "/admin/blogs", label: "Blog posts", icon: "blogs" },
] as const;

function Logo() {
  return (
    <Link href="/admin" className="flex items-center gap-3">
      <Image src="/logo-nav.webp" alt="XCLER" width={96} height={28} className="h-7 w-auto" priority />
      <span className="rounded-full border border-cream/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
        Admin
      </span>
    </Link>
  );
}

function CenteredCard({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-cream/10 bg-charcoal/80 p-8 shadow-2xl backdrop-blur">
        {children}
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const pathname = usePathname();

  // Authentication is enforced on the server (HttpOnly session cookie checked by every admin API).
  // This only asks the server whether the current browser is signed in.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { configured?: boolean; authenticated?: boolean }) => {
        if (cancelled) return;
        if (!data.configured) setAuth("not-configured");
        else setAuth(data.authenticated ? "signed-in" : "signed-out");
      })
      .catch(() => !cancelled && setAuth("signed-out"));
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setPassword("");
        setAuth("signed-in");
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "Login failed");
      }
    } catch {
      setError("Network error. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    setAuth("signed-out");
  };

  if (auth === "checking") {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-cream/20 border-t-sage" aria-label="Loading" />
      </div>
    );
  }

  if (auth === "not-configured") {
    return (
      <CenteredCard>
        <Logo />
        <p className="mt-6 text-sm text-cream/70">
          Admin access is disabled. Set the <code className="text-sage">ADMIN_PASSWORD</code> environment
          variable (12+ characters) on the server to enable it.
        </p>
      </CenteredCard>
    );
  }

  if (auth !== "signed-in") {
    return (
      <CenteredCard>
        <Logo />
        <h1 className="mt-8 font-heading text-2xl font-bold">Sign in</h1>
        <p className="mt-1 text-sm text-cream/55">Leads, blog posts and site overview.</p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              autoFocus
              required
              className="mt-2 w-full rounded-xl border border-cream/15 bg-richblack/60 px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-sage"
            />
          </label>
          {error ? (
            <p className="text-sm text-terracotta-light" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-sage py-3 font-heading font-semibold text-richblack transition-colors hover:bg-sage-light disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </CenteredCard>
    );
  }

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="relative z-10 min-h-screen">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-cream/10 bg-charcoal/80 px-5 py-6 backdrop-blur md:flex">
        <Logo />
        <nav className="mt-10 space-y-1" aria-label="Admin">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-sage/10 text-sage"
                  : "text-cream/60 hover:bg-cream/5 hover:text-cream"
              )}
            >
              <Icon name={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-1 border-t border-cream/10 pt-4">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-cream/60 transition-colors hover:bg-cream/5 hover:text-cream"
          >
            <Icon name="external" />
            View website
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-cream/60 transition-colors hover:bg-terracotta/10 hover:text-terracotta-light"
          >
            <Icon name="logout" />
            Log out
          </button>
        </div>
      </aside>

      {/* Top bar (mobile) */}
      <header className="sticky top-0 z-30 border-b border-cream/10 bg-charcoal/90 backdrop-blur md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo />
          <button type="button" onClick={handleLogout} className="text-xs text-cream/60 hover:text-terracotta-light">
            Log out
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2" aria-label="Admin">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium",
                isActive(item.href) ? "bg-sage/10 text-sage" : "text-cream/60"
              )}
            >
              <Icon name={item.icon} className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="px-4 py-8 md:ml-64 md:px-10 md:py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
