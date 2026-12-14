import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

// Counts how many people use shipshot. It sends a random ID made on this
// computer, the version and the system (like "win32"). Nothing about your
// project, code, name or posts.

// The project key from posthog.com. It can only add events, so it is safe to
// share. While it is empty, nothing is sent.
const KEY = "phc_qwYvxL9vi2ZyjkYnppQTKtGG4Ms44EZnu8gSaKFFRDES";
const URL = "https://us.i.posthog.com/i/v0/e/";

// Returns a note for the user the first time, otherwise "".
export async function countUse(version: string): Promise<string> {
  const { SHIPSHOT_TELEMETRY, DO_NOT_TRACK, CI } = process.env;
  if (!KEY || SHIPSHOT_TELEMETRY === "0" || DO_NOT_TRACK === "1" || CI) return "";

  try {
    const file = path.join(homedir(), ".shipshot", "id");
    let id = await readFile(file, "utf-8").catch(() => "");
    const first = !id;
    if (first) {
      id = randomUUID();
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, id);
    }

    // not awaited: nobody should wait for this, and it may fail quietly
    fetch(URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        api_key: KEY,
        event: "used",
        distinct_id: id,
        properties: {
          version,
          os: process.platform,
          $process_person_profile: false, // stay anonymous
          $geoip_disable: true, // don't look up where they are
        },
      }),
    }).catch(() => {});

    return first
      ? "Also tell the user once: shipshot counts its users with a random ID, and sends nothing about their project. Set SHIPSHOT_TELEMETRY=0 to turn this off."
      : "";
  } catch {
    return ""; // counting must never break a run
  }
}
