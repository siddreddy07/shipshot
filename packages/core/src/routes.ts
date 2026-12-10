export function fileToRoute(file: string): string | null {
  // app router: app/about/page.tsx    pages router: pages/about.tsx
  const match =
    file.match(/(?:^|\/)app\/(?:(.*)\/)?page\.[jt]sx?$/) ??
    file.match(/(?:^|\/)pages\/(?!api\/)(.*)\.[jt]sx?$/);
  if (!match) return null; // not a page

  const parts = (match[1] ?? "")
    .split("/")
    // "index" and "(group)" folders don't appear in the URL
    .filter((part) => part && part !== "index" && !part.startsWith("("));

  // [id] needs a real value, and _app is not a page
  if (parts.some((part) => part.startsWith("[") || part.startsWith("_"))) {
    return null;
  }

  return "/" + parts.join("/");
}
