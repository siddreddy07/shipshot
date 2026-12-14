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
          query: "select count(distinct distinct_id) from events where event = 'used'",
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
