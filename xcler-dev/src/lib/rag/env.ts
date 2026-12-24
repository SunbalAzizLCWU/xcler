export function getGroqApiKey() {
  return process.env.GROQ_API_KEY?.trim() || "";
}

export function getJinaApiKey() {
  return process.env.JINA_API_KEY?.trim() || "";
}

function readSupabaseEnv() {
  const url = (
    process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || ""
  ).replace(/\/+$/, "");
  const serviceKey =
    process.env.SUPABASE_SERVICE_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  return { url, serviceKey };
}

export function getSupabaseConfig() {
  const { url, serviceKey } = readSupabaseEnv();
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

/** Names (never values) of the Supabase settings that are not set. */
export function missingSupabaseEnv(): string[] {
  const { url, serviceKey } = readSupabaseEnv();
  const missing: string[] = [];
  if (!url) missing.push("SUPABASE_URL");
  if (!serviceKey) missing.push("SUPABASE_SERVICE_KEY");
  return missing;
}

export function getRagEnv() {
  const supabase = getSupabaseConfig();
  return {
    groqApiKey: getGroqApiKey(),
    jinaApiKey: getJinaApiKey(),
    supabaseUrl: supabase?.url || "",
    supabaseServiceKey: supabase?.serviceKey || "",
  };
}

export function getSessionSecret() {
  return (
    process.env.ASSISTANT_SESSION_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.GROQ_API_KEY?.trim() ||
    "xcler-assistant-dev-secret"
  );
}

export function isRemoteSupabaseRagEnabled() {
  return process.env.RAG_USE_SUPABASE === "1";
}
