import { NextResponse } from "next/server";
import { requireAdmin, NO_STORE } from "@/lib/admin-auth";
import {
  LEAD_STATUSES,
  deleteLead,
  getLeadStoreKind,
  listLeads,
  updateLeadStatus,
  type LeadStatus,
} from "@/lib/leads-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const store = getLeadStoreKind();
  try {
    const leads = await listLeads();
    return NextResponse.json({ leads, store, storeError: null }, { headers: NO_STORE });
  } catch (error) {
    console.error("Listing leads failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    const missingTable = /leads|42P01|PGRST205|relation/i.test(message);
    return NextResponse.json(
      {
        leads: [],
        store,
        storeError: missingTable
          ? "The leads table does not exist yet. Run scripts/leads_schema.sql in Supabase."
          : "Lead storage is unavailable right now.",
      },
      { headers: NO_STORE }
    );
  }
}

export async function PUT(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const { id, status } = (await request.json().catch(() => ({}))) as { id?: string; status?: string };
  if (!id || !status || !LEAD_STATUSES.includes(status as LeadStatus)) {
    return NextResponse.json({ error: "Missing id or invalid status" }, { status: 400 });
  }
  try {
    const updated = await updateLeadStatus(id, status as LeadStatus);
    if (!updated) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    return NextResponse.json({ success: true }, { headers: NO_STORE });
  } catch (error) {
    console.error("Updating lead failed:", error);
    return NextResponse.json({ error: "Could not update the lead" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const { id } = (await request.json().catch(() => ({}))) as { id?: string };
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  try {
    const deleted = await deleteLead(id);
    if (!deleted) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    return NextResponse.json({ success: true }, { headers: NO_STORE });
  } catch (error) {
    console.error("Deleting lead failed:", error);
    return NextResponse.json({ error: "Could not delete the lead" }, { status: 500 });
  }
}
