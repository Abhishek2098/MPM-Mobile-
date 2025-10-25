// src/lib/drive-utils.ts

/**
 * Extract a Google Drive file/folder ID from a URL *or* return the
 * input if it already looks like an ID.
 * Supports:
 *  - https://drive.google.com/drive/folders/<id>
 *  - https://drive.google.com/file/d/<id>/view
 *  - https://drive.google.com/open?id=<id>
 *  - https://drive.google.com/uc?id=<id>
 *  - plain IDs (A–Z, a–z, 0–9, _ or -, length >= 10)
 */
export function getDriveId(input: string | null | undefined): string | null {
  if (!input) return null;
  const s = String(input).trim();
  // Plain-looking ID
  if (!s.startsWith("http") && /^[A-Za-z0-9_-]{10,}$/.test(s)) return s;

  try {
    const u = new URL(s);

    if (!u.hostname.includes("drive.google.com")) return null;

    // /drive/folders/<id>
    let m = u.pathname.match(/\/folders\/([A-Za-z0-9_-]+)/);
    if (m?.[1]) return m[1];

    // /file/d/<id>/...
    m = u.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
    if (m?.[1]) return m[1];

    // ?id=<id> (open, uc, etc.)
    const qId =
      u.searchParams.get("id") ||
      u.searchParams.get("folder") ||
      u.searchParams.get("driveid");
    if (qId && /^[A-Za-z0-9_-]{10,}$/.test(qId)) return qId;

    return null;
  } catch {
    return null;
  }
}