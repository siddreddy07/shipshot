// Supabase, called straight over its web API from the server. See supabase.sql
// for the tables and who may do what.
export async function supabase(path: string, init: RequestInit & { next?: { revalidate: number } } = {}) {
  const { NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = process.env;
  if (!url || !key) return null; // not set up yet

  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, "content-type": "application/json" },
  }).catch(() => null);
}
