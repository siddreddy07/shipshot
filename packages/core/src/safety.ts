// The diff goes to an AI that writes public posts, so secrets are removed here,
// in code, and never rely on the AI being careful.

const privateFiles = /(^|\/)(\.env[^/]*|\.npmrc|credentials[^/]*|secrets?\.[^/]*|[^/]*\.(pem|key|p12|pfx))$/i;

const secrets: [RegExp, string][] = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(-----END [A-Z ]*PRIVATE KEY-----|$)/g, "[hidden]"],
  // keys that are recognisable by how they start
  [/\b(sk|pk|rk)[-_][A-Za-z0-9_-]{16,}/g, "[hidden]"],
  [/\b(ghp|gho|ghs|github_pat|glpat|xox[abprs])[-_][A-Za-z0-9_-]{16,}/g, "[hidden]"],
  [/\b(AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,})/g, "[hidden]"],
  [/\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, "[hidden]"],
  // user:password inside a database or web address
  [/(\w+:\/\/)[^/\s:"'@]+:[^/\s"'@]+@/g, "$1[hidden]@"],
  [/\b[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}\b/gi, "[hidden email]"],
  // anything named like a secret: apiKey = "..." or API_KEY=...
  [/((?:api[_-]?key|secret|token|password|passwd|authorization)[\w-]*["']?\s*[:=]\s*)(["'`])[^"'`\n]{4,}\2/gi, "$1$2[hidden]$2"],
  [/^([+ -]\s*(?:export\s+)?[A-Z0-9_]*(?:KEY|SECRET|TOKEN|PASSWORD)[A-Z0-9_]*=).+$/gm, "$1[hidden]"],
];

export function removeSecrets(diff: string): string {
  // drop private files completely, whatever is in them
  const kept = diff
    .split(/^(?=diff --git )/m)
    .filter((file) => !privateFiles.test(file.split("\n")[0]!.split(" b/").at(-1)!))
    .join("");

  return secrets.reduce((text, [find, put]) => text.replace(find, put), kept);
}
