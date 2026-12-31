import dimensions from "./image-dimensions.json";
// Maps the image paths used in the content files to the uploaded site assets.
const assets = import.meta.glob<{ url: string }>("../assets/site/*.asset.json", { eager: true, import: "default" });
const retinaAssets = import.meta.glob<{ url: string }>("../assets/site/retina/*.asset.json", { eager: true, import: "default" });
const variants = new Map<string, { url: string; width: number }[]>();
for (const [path, asset] of Object.entries(retinaAssets)) {
  const match = /\/([^/]+)-(\d+)\.webp\.asset\.json$/.exec(path);
  if (!match?.[1] || !match[2]) continue;
  const list = variants.get(match[1]) ?? [];
  list.push({ url: asset.url, width: Number(match[2]) });
  variants.set(match[1], list);
}
for (const list of variants.values()) list.sort((a, b) => a.width - b.width);

const byName = new Map<string, string>();
for (const [path, asset] of Object.entries(assets)) {
  const file = path.split("/").pop() ?? "";
  byName.set(file.replace(/\.asset\.json$/, ""), asset.url);
}

export function img(path: string): string {
  const name = path.split("/").pop() ?? "";
  return variants.get(name)?.at(-1)?.url ?? byName.get(name) ?? "";
}

// The browser selects enough pixels for the displayed width and its pixel density.
const originalPhotoFocus: Record<string, string> = {
  "michel-lachen.jpg": "48% 35%",
  "michel-mobilitaet.jpg": "55% 50%",
  "michel-plank.jpg": "50% 38%",
  "michel-ruhe.jpg": "52% 45%",
};

export function imageProps(path: string, sizes = "(max-width: 600px) max(100vw, 760px), max(50vw, 1000px)") {
  const name = path.split("/").pop() ?? "";
  const list = variants.get(name);
  const size = (dimensions as Record<string, { width: number; height: number }>)[name];
  return {
    src: img(path),
    ...(size ?? {}),
    ...(originalPhotoFocus[name] ? { style: { objectPosition: originalPhotoFocus[name], filter: "none" } } : {}),
    ...(list ? { srcSet: list.map((item) => `${item.url} ${item.width}w`).join(", "), sizes } : {}),
  };
}

/** Share cards need an absolute public URL; asset pointers may be root-relative. */
export function shareImage(path: string) {
  const url = img(path);
  return url ? new URL(url, "https://alive-in-motion-mich.lovable.app").href : "";
}
