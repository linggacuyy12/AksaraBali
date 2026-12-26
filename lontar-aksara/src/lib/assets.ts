const RAW_CDN_BASE = (import.meta.env.VITE_ASSET_CDN_URL ?? "").trim();

export function resolveAssetUrl(path: string, cdnBase = RAW_CDN_BASE): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  const cleanBase = cdnBase.trim().replace(/\/+$/, "");
  if (!cleanBase) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${normalizedPath}`;
}

export function assetUrl(path: string): string {
  return resolveAssetUrl(path);
}
