// The count starts here (UTC). Anything sent before it is ignored.
const countFrom = "2026-12-14 11:03:33";

// Package scanners call every function they find with made-up values, so only
// events that look like a real run are counted.
// Each internet address counts once. The random ID is used if there is none.
const realUsers = `select count(distinct coalesce(nullif(toString(properties.$ip), ''), distinct_id))
  from events
  where event = 'used'
  and timestamp >= toDateTime('${countFrom}', 'UTC')
  and match(toString(properties.version), '^[0-9]+[.][0-9]+[.][0-9]+$')
  and toString(properties.os) in ('win32', 'darwin', 'linux')`;

// How many people have run shipshot, asked from PostHog on the server. The key
// can read the project, so it lives in the environment and never in the browser.
export async function countUsers(): Promise<number> {
  const { POSTHOG_PERSONAL_API_KEY: key, POSTHOG_PROJECT_ID: project } = process.env;
  const host = process.env.POSTHOG_HOST ?? "https://us.posthog.com";
  if (!key || !project) return 0;

  try {
    const answer = await fetch(`${host}/api/projects/${project}/query/`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        query: {
          kind: "HogQLQuery",
          query: realUsers,
        },
      }),
      next: { revalidate: 3600 }, // ask again at most once an hour
    });
    const data = await answer.json();
    return Number(data.results?.[0]?.[0]) || 0;
  } catch {
    return 0; // the page must load even if PostHog is down
  }
}
