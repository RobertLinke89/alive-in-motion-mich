// Maps the image paths used in the content files to the uploaded site assets.
const assets = import.meta.glob<{ url: string }>("../assets/site/*.asset.json", { eager: true, import: "default" });

const byName = new Map<string, string>();
for (const [path, asset] of Object.entries(assets)) {
  const file = path.split("/").pop() ?? "";
  byName.set(file.replace(/\.asset\.json$/, ""), asset.url);
}

export function img(path: string): string {
  const name = path.split("/").pop() ?? "";
  return byName.get(name) ?? "";
}
