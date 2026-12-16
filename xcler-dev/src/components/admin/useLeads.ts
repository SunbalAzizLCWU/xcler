"use client";

import { useCallback, useEffect, useState } from "react";
import type { Lead } from "@/lib/leads-types";

type LeadsResponse = { leads?: Lead[]; store?: string; storeError?: string | null };

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [storeError, setStoreError] = useState<string | null>(null);
  const [store, setStore] = useState<string>("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      const data = (await res.json()) as LeadsResponse;
      setLeads(data.leads ?? []);
      setStore(data.store ?? "");
      setStoreError(res.ok ? data.storeError ?? null : "Could not load leads.");
    } catch {
      setStoreError("Could not load leads.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { leads, setLeads, loading, storeError, store, reload };
}
