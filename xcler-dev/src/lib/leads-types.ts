/** Shared lead types (safe to import in client components). */
export const LEAD_STATUSES = ["new", "contacted", "qualified", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  createdAt: string;
  status: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  formSource: string;
  pageUrl: string;
  emailStatus: string;
  emailError: string;
  notificationEmailId: string | null;
  customerEmailId: string | null;
};
