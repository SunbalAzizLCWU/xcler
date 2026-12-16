"use client";

import { Fragment, useMemo, useState } from "react";
import { EmptyState, Notice, PageHeader, Panel, StatusBadge, formatDate } from "@/components/admin/ui";
import { useLeads } from "@/components/admin/useLeads";
import { LEAD_STATUSES } from "@/lib/leads-types";
import { cn } from "@/lib/utils";

function toCsv(rows: string[][]) {
  return rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n");
}

export function LeadsClient() {
  const { leads, setLeads, loading, storeError, reload } = useLeads();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (status !== "all" && lead.status !== status) return false;
      if (!q) return true;
      return [lead.name, lead.email, lead.company, lead.service, lead.message]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [leads, query, status]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: leads.length };
    for (const lead of leads) map[lead.status] = (map[lead.status] ?? 0) + 1;
    return map;
  }, [leads]);

  const changeStatus = async (id: string, next: string) => {
    setBusyId(id);
    setActionError("");
    const previous = leads;
    setLeads(leads.map((lead) => (lead.id === id ? { ...lead, status: next } : lead)));
    const res = await fetch("/api/admin/leads", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    }).catch(() => null);
    if (!res?.ok) {
      setLeads(previous);
      setActionError("Could not update the status. Try again.");
    }
    setBusyId(null);
  };

  const remove = async (id: string, name: string) => {
    if (!window.confirm(`Delete the lead from ${name}? This cannot be undone.`)) return;
    setBusyId(id);
    setActionError("");
    const res = await fetch("/api/admin/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).catch(() => null);
    if (res?.ok) setLeads(leads.filter((lead) => lead.id !== id));
    else setActionError("Could not delete the lead. Try again.");
    setBusyId(null);
  };

  const exportCsv = () => {
    const header = ["Date", "Status", "Name", "Email", "Company", "Service", "Budget", "Message", "Page"];
    const rows = filtered.map((lead) => [
      lead.createdAt,
      lead.status,
      lead.name,
      lead.email,
      lead.company,
      lead.service,
      lead.budget,
      lead.message,
      lead.pageUrl,
    ]);
    const blob = new Blob([toCsv([header, ...rows])], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `xcler-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Pipeline"
        title="Leads"
        description="Every contact-form submission. Update the status as you follow up."
        actions={
          <>
            <button
              type="button"
              onClick={() => void reload()}
              className="rounded-xl border border-cream/15 px-4 py-2 text-sm text-cream/80 transition-colors hover:border-cream/30 hover:text-cream"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={filtered.length === 0}
              className="rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-richblack transition-colors hover:bg-sage-light disabled:opacity-40"
            >
              Export CSV
            </button>
          </>
        }
      />

      {storeError ? <Notice>{storeError}</Notice> : null}
      {actionError ? <Notice>{actionError}</Notice> : null}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {["all", ...LEAD_STATUSES].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors",
                status === option
                  ? "border-sage/50 bg-sage/10 text-sage"
                  : "border-cream/10 text-cream/55 hover:border-cream/25 hover:text-cream"
              )}
            >
              {option} <span className="opacity-60">{counts[option] ?? 0}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name, email, company, message…"
          aria-label="Search leads"
          className="w-full rounded-xl border border-cream/15 bg-richblack/60 px-4 py-2 text-sm outline-none placeholder:text-cream/30 focus:border-sage lg:w-80"
        />
      </div>

      <Panel className="overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-lg bg-cream/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title={leads.length === 0 ? "No leads yet" : "No matching leads"}
            description={
              leads.length === 0
                ? "New contact-form submissions will appear here."
                : "Try another status or search term."
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-cream/10 font-mono text-[11px] uppercase tracking-[0.15em] text-cream/45">
                <tr>
                  <th className="px-5 py-3 font-normal">Received</th>
                  <th className="px-5 py-3 font-normal">Contact</th>
                  <th className="px-5 py-3 font-normal">Service</th>
                  <th className="px-5 py-3 font-normal">Budget</th>
                  <th className="px-5 py-3 font-normal">Status</th>
                  <th className="px-5 py-3 font-normal" aria-label="Actions" />
                </tr>
              </thead>
              <tbody className="divide-y divide-cream/10">
                {filtered.map((lead) => {
                  const open = openId === lead.id;
                  return (
                    <Fragment key={lead.id}>
                      <tr className={cn("align-top transition-colors hover:bg-cream/[0.03]", open && "bg-cream/[0.03]")}>
                        <td className="whitespace-nowrap px-5 py-4 text-cream/60">{formatDate(lead.createdAt, true)}</td>
                        <td className="px-5 py-4">
                          <p className="font-medium">{lead.name}</p>
                          <a href={`mailto:${lead.email}`} className="text-cream/55 hover:text-sage">
                            {lead.email}
                          </a>
                          {lead.company ? <p className="text-xs text-cream/40">{lead.company}</p> : null}
                        </td>
                        <td className="px-5 py-4 text-cream/80">{lead.service || "–"}</td>
                        <td className="px-5 py-4 text-cream/70">{lead.budget || "–"}</td>
                        <td className="px-5 py-4">
                          <select
                            value={lead.status}
                            disabled={busyId === lead.id}
                            onChange={(event) => void changeStatus(lead.id, event.target.value)}
                            aria-label={`Status for ${lead.name}`}
                            className="rounded-lg border border-cream/15 bg-richblack px-2 py-1 text-xs capitalize outline-none focus:border-sage"
                          >
                            {LEAD_STATUSES.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setOpenId(open ? null : lead.id)}
                            aria-expanded={open}
                            className="text-sm text-sage hover:text-sage-light"
                          >
                            {open ? "Hide" : "Details"}
                          </button>
                        </td>
                      </tr>
                      {open ? (
                        <tr className="bg-cream/[0.03]">
                          <td colSpan={6} className="px-5 pb-5">
                            <div className="grid gap-4 rounded-xl border border-cream/10 bg-richblack/50 p-4 md:grid-cols-3">
                              <div className="md:col-span-2">
                                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">Message</p>
                                <p className="mt-2 whitespace-pre-wrap text-cream/85">{lead.message || "–"}</p>
                              </div>
                              <dl className="space-y-2 text-xs">
                                <div>
                                  <dt className="text-cream/40">Status</dt>
                                  <dd className="mt-0.5"><StatusBadge status={lead.status} /></dd>
                                </div>
                                <div>
                                  <dt className="text-cream/40">Form</dt>
                                  <dd className="text-cream/75">{lead.formSource || "–"}</dd>
                                </div>
                                <div>
                                  <dt className="text-cream/40">Page</dt>
                                  <dd className="break-all text-cream/75">{lead.pageUrl || "–"}</dd>
                                </div>
                                <div>
                                  <dt className="text-cream/40">Email delivery</dt>
                                  <dd className="text-cream/75">
                                    {lead.emailStatus || "–"}
                                    {lead.emailError ? ` (${lead.emailError})` : ""}
                                  </dd>
                                </div>
                              </dl>
                              <div className="flex flex-wrap gap-2 md:col-span-3">
                                <a
                                  href={`mailto:${lead.email}?subject=${encodeURIComponent(`Your enquiry to XCLER: ${lead.service}`)}`}
                                  className="rounded-lg bg-sage px-3 py-1.5 text-xs font-semibold text-richblack hover:bg-sage-light"
                                >
                                  Reply by email
                                </a>
                                <button
                                  type="button"
                                  disabled={busyId === lead.id}
                                  onClick={() => void remove(lead.id, lead.name)}
                                  className="rounded-lg border border-terracotta/40 px-3 py-1.5 text-xs text-terracotta-light hover:bg-terracotta/10"
                                >
                                  Delete lead
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
