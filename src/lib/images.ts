// src/lib/images.ts
/** Convert Google Drive “view” links to a direct image URL */
export function normalizeImageUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname === "drive.google.com") {
      // /file/d/<id>/view?...  →  /uc?export=view&id=<id>
      const m = u.pathname.match(/\/file\/d\/([^/]+)\//);
      if (m?.[1]) return `https://drive.google.com/uc?export=view&id=${m[1]}`;
    }
    return url;
  } catch {
    return url;
  }
}