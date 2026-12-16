import fs from "fs";
import path from "path";
import { getSupabaseConfig } from "@/lib/rag/env";

/**
 * Lead storage. Production stores leads in the Supabase table `public.leads`
 * (scripts/leads_schema.sql). Vercel's filesystem is read-only, so the JSON file in
 * data/leads.json is only a local-development fallback.
 */

import type { Lead, LeadStatus } from "@/lib/leads-types";

export { LEAD_STATUSES } from "@/lib/leads-types";
export type { Lead, LeadStatus } from "@/lib/leads-types";

export type LeadStoreKind = "supabase" | "file";

type LeadRow = {
  id: string;
  created_at: string;
  status: string;
  name: string;
  email: string;
  company: string | null;
  service: string | null;
  budget: string | null;
  message: string | null;
  form_source: string | null;
  page_url: string | null;
  email_status: string | null;
  email_error: string | null;
  notification_email_id: string | null;
  customer_email_id: string | null;
};

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

function toRow(lead: Lead): LeadRow {
  return {
    id: lead.id,
    created_at: lead.createdAt,
    status: lead.status,
    name: lead.name,
    email: lead.email,
    company: lead.company || null,
    service: lead.service || null,
    budget: lead.budget || null,
    message: lead.message || null,
    form_source: lead.formSource || null,
    page_url: lead.pageUrl || null,
    email_status: lead.emailStatus || null,
    email_error: lead.emailError || null,
    notification_email_id: lead.notificationEmailId,
    customer_email_id: lead.customerEmailId,
  };
}

function fromRow(row: LeadRow): Lead {
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    name: row.name,
    email: row.email,
    company: row.company ?? "",
    service: row.service ?? "",
    budget: row.budget ?? "",
    message: row.message ?? "",
    formSource: row.form_source ?? "",
    pageUrl: row.page_url ?? "",
    emailStatus: row.email_status ?? "",
    emailError: row.email_error ?? "",
    notificationEmailId: row.notification_email_id,
    customerEmailId: row.customer_email_id,
  };
}

function normalizeFileLead(raw: Record<string, unknown>): Lead {
  const text = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string) : "");
  return {
    id: text("id"),
    createdAt: text("createdAt") || new Date(0).toISOString(),
    status: text("status") || "new",
    name: text("name"),
    email: text("email"),
    company: text("company"),
    service: text("service"),
    budget: text("budget"),
    message: text("message"),
    formSource: text("formSource"),
    pageUrl: text("pageUrl"),
    emailStatus: text("emailStatus"),
    emailError: text("emailError"),
    notificationEmailId: (raw.notificationEmailId as string | null) ?? null,
    customerEmailId: (raw.customerEmailId as string | null) ?? null,
  };
}

async function supabaseRequest(pathAndQuery: string, init: RequestInit = {}) {
  const config = getSupabaseConfig();
  if (!config) throw new Error("Supabase is not configured");
  const response = await fetch(`${config.url.replace(/\/+$/, "")}/rest/v1/${pathAndQuery}`, {
    ...init,
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300);
    throw new Error(`Supabase ${response.status}: ${detail}`);
  }
  return response;
}

function readFileLeads(): Lead[] {
  if (!fs.existsSync(LEADS_FILE)) return [];
  const parsed = JSON.parse(fs.readFileSync(LEADS_FILE, "utf-8")) as Record<string, unknown>[];
  return parsed.map(normalizeFileLead);
}

function writeFileLeads(leads: Lead[]) {
  fs.mkdirSync(path.dirname(LEADS_FILE), { recursive: true });
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

export function getLeadStoreKind(): LeadStoreKind {
  return getSupabaseConfig() ? "supabase" : "file";
}

/** Insert or update a lead. Never throws: a storage problem must not break the contact form. */
export async function saveLead(lead: Lead): Promise<boolean> {
  try {
    if (getLeadStoreKind() === "supabase") {
      await supabaseRequest("leads?on_conflict=id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(toRow(lead)),
      });
      return true;
    }
    const leads = readFileLeads().filter((existing) => existing.id !== lead.id);
    leads.push(lead);
    writeFileLeads(leads);
    return true;
  } catch (error) {
    console.error("Lead storage failed:", error);
    return false;
  }
}

/** Newest first. */
export async function listLeads(): Promise<Lead[]> {
  if (getLeadStoreKind() === "supabase") {
    const response = await supabaseRequest("leads?select=*&order=created_at.desc&limit=1000");
    return ((await response.json()) as LeadRow[]).map(fromRow);
  }
  return readFileLeads().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<boolean> {
  if (getLeadStoreKind() === "supabase") {
    const response = await supabaseRequest(`leads?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ status }),
    });
    return ((await response.json()) as unknown[]).length > 0;
  }
  const leads = readFileLeads();
  const lead = leads.find((entry) => entry.id === id);
  if (!lead) return false;
  lead.status = status;
  writeFileLeads(leads);
  return true;
}

export async function deleteLead(id: string): Promise<boolean> {
  if (getLeadStoreKind() === "supabase") {
    const response = await supabaseRequest(`leads?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Prefer: "return=representation" },
    });
    return ((await response.json()) as unknown[]).length > 0;
  }
  const leads = readFileLeads();
  const remaining = leads.filter((entry) => entry.id !== id);
  if (remaining.length === leads.length) return false;
  writeFileLeads(remaining);
  return true;
}
