// src/lib/drive.ts
/**
 * Accepts either a naked Drive folder ID or a full URL and returns the folder ID.
 * Supports links like:
 *  - https://drive.google.com/drive/folders/<ID>
 *  - https://drive.google.com/drive/u/0/folders/<ID>?usp=drive_link
 *  - https://drive.google.com/drive/folders/<ID>/something
 * If parsing fails, returns the original string.
 */
export function parseDriveFolderId(input: string): string {
  const s = (input || "").trim();
  if (!s) return s;

  // Already looks like an ID (no slashes, typical length/charset)
  if (/^[A-Za-z0-9_-]{10,}$/.test(s) && !s.includes("/")) return s;

  try {
    const url = new URL(s);
    if (url.hostname.includes("drive.google.com")) {
      // /drive/folders/<id>(/...)?
      const m = url.pathname.match(/\/drive\/(?:u\/\d+\/)?folders\/([A-Za-z0-9_-]+)/);
      if (m?.[1]) return m[1];
    }
  } catch {
    // not a URL—fall through
  }
  return s;
}