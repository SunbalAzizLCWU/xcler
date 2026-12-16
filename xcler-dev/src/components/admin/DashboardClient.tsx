"use client";

import Link from "next/link";
import { useMemo } from "react";
import { EmptyState, Notice, PageHeader, Panel, StatCard, StatusBadge, formatDate } from "@/components/admin/ui";
import { useLeads } from "@/components/admin/useLeads";

export type BlogStats = {
  total: number;
  en: number;
  de: number;
  latest: { title: string; publishedAt: string; href: string } | null;
};

const DAY = 24 * 60 * 60 * 1000;

export function DashboardClient({ blogStats }: { blogStats: BlogStats }) {
  const { leads, loading, storeError } = useLeads();

  const stats = useMemo(() => {
    const now = Date.now();
    const last30 = leads.filter((lead) => now - new Date(lead.createdAt).getTime() <= 30 * DAY);
    const previous30 = leads.filter((lead) => {
      const age = now - new Date(lead.createdAt).getTime();
      return age > 30 * DAY && age <= 60 * DAY;
    });
    const byService = new Map<string, number>();
    for (const lead of leads) {
      const key = lead.service || "Not specified";
      byService.set(key, (byService.get(key) ?? 0) + 1);
    }
    const services = [...byService.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    return {
      newCount: leads.filter((lead) => lead.status === "new").length,
      last30: last30.length,
      previous30: previous30.length,
      services,
      maxService: services[0]?.[1] ?? 1,
    };
  }, [leads]);

  const trend =
    stats.previous30 === 0
      ? "vs. 0 in the 30 days before"
      : `${stats.last30 >= stats.previous30 ? "+" : ""}${stats.last30 - stats.previous30} vs. previous 30 days`;

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Overview" title="Dashboard" description="Leads from the contact forms and published content at a glance." />

      {storeError ? <Notice>{storeError}</Notice> : null}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total leads" value={loading ? "…" : leads.length} hint="All time" />
        <StatCard label="New leads" value={loading ? "…" : stats.newCount} hint="Waiting for a reply" accent="terracotta" />
        <StatCard label="Last 30 days" value={loading ? "…" : stats.last30} hint={loading ? undefined : trend} accent="sage" />
        <StatCard label="Blog posts" value={blogStats.total} hint={`${blogStats.de} German · ${blogStats.en} English`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
            <h2 className="font-heading text-lg font-semibold">Recent leads</h2>
            <Link href="/admin/leads" className="text-sm text-sage hover:text-sage-light">
              View all →
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded-lg bg-cream/5" />
              ))}
            </div>
          ) : leads.length === 0 ? (
            <EmptyState title="No leads yet" description="New contact-form submissions will appear here." />
          ) : (
            <ul className="divide-y divide-cream/10">
              {leads.slice(0, 6).map((lead) => (
                <li key={lead.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{lead.name}</p>
                    <p className="truncate text-sm text-cream/50">
                      {lead.service || "No service"} · {lead.budget || "No budget"}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <StatusBadge status={lead.status} />
                    <p className="mt-1 text-xs text-cream/40">{formatDate(lead.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <div className="space-y-4">
          <Panel className="p-5">
            <h2 className="font-heading text-lg font-semibold">Leads by service</h2>
            {stats.services.length === 0 ? (
              <p className="mt-3 text-sm text-cream/50">No data yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {stats.services.map(([service, count]) => (
                  <li key={service}>
                    <div className="flex justify-between text-sm">
                      <span className="truncate pr-2 text-cream/80">{service}</span>
                      <span className="font-mono text-cream/60">{count}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-cream/10">
                      <div
                        className="h-1.5 rounded-full bg-sage"
                        style={{ width: `${Math.max(6, (count / stats.maxService) * 100)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel className="p-5">
            <h2 className="font-heading text-lg font-semibold">Latest post</h2>
            {blogStats.latest ? (
              <a href={blogStats.latest.href} target="_blank" rel="noreferrer" className="group mt-3 block">
                <p className="font-medium group-hover:text-sage">{blogStats.latest.title}</p>
                <p className="mt-1 text-xs text-cream/45">{formatDate(blogStats.latest.publishedAt)}</p>
              </a>
            ) : (
              <p className="mt-3 text-sm text-cream/50">No posts yet.</p>
            )}
            <Link href="/admin/blogs" className="mt-4 inline-block text-sm text-sage hover:text-sage-light">
              All posts →
            </Link>
          </Panel>
        </div>
      </div>
    </div>
  );
}
