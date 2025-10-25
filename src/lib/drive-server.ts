// src/lib/drive-server.ts
// Server-only helpers for Google Drive
import "server-only";
import { google } from "googleapis";

const SERVICE_EMAIL = process.env.GOOGLE_SERVICE_EMAIL;
const RAW_KEY =
  process.env.GOOGLE_SERVICE_PRIVATE_KEY ??
  (process.env.GOOGLE_SERVICE_PRIVATE_KEY_B64
    ? Buffer.from(process.env.GOOGLE_SERVICE_PRIVATE_KEY_B64, "base64").toString("utf8")
    : undefined);

if (!SERVICE_EMAIL || !RAW_KEY) {
  throw new Error(
    "Missing GOOGLE_SERVICE_EMAIL or GOOGLE_SERVICE_PRIVATE_KEY(_B64). Put them in .env and restart dev."
  );
}

const PRIVATE_KEY = RAW_KEY.replace(/\\n/g, "\n");
const SCOPES = ["https://www.googleapis.com/auth/drive.readonly"];

let driveClient: import("googleapis").drive_v3.Drive | null = null;

// Exported so API routes can reuse the client
export async function getDrive() {
  if (driveClient) return driveClient;
  const auth = new google.auth.JWT({
    email: SERVICE_EMAIL,
    key: PRIVATE_KEY,
    scopes: SCOPES,
  });
  driveClient = google.drive({ version: "v3", auth });
  return driveClient;
}

// Handy for /api/drive/* routes that need to fetch bytes via alt=media
export async function getAccessToken(): Promise<string> {
  const drive: any = await getDrive();
  const auth = drive?.context?._options?.auth;
  const t = await auth.getAccessToken();
  return typeof t === "string" ? t : t?.token;
}

export type DriveItem = {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  thumbnailLink?: string;
  webViewLink?: string;
  webContentLink?: string;
  imageMediaMetadata?: { width?: number; height?: number };
  timeCreated?: string;
  modifiedTime?: string;
};

function mapFile(f: any): DriveItem {
  return {
    id: f.id!,
    name: f.name!,
    mimeType: f.mimeType!,
    size: f.size,
    thumbnailLink: f.thumbnailLink,
    webViewLink: f.webViewLink,
    webContentLink: f.webContentLink,
    imageMediaMetadata: f.imageMediaMetadata as any,
    timeCreated: f.createdTime,
    modifiedTime: f.modifiedTime,
  };
}

/** Low-level list for any files inside a folder (fetches all pages) */
export async function listFolder(folderId: string): Promise<DriveItem[]> {
  const drive = await getDrive();
  const out: DriveItem[] = [];
  let pageToken: string | undefined;

  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      pageSize: 1000, // max allowed by Drive
      pageToken,
      orderBy: "name_natural",
      includeItemsFromAllDrives: true,
      supportsAllDrives: true,
      fields:
        "nextPageToken, files(id,name,mimeType,thumbnailLink,webViewLink,webContentLink,size,imageMediaMetadata,createdTime,modifiedTime)",
    });
    if (res.data.files?.length) {
      out.push(...res.data.files.map(mapFile));
    }
    pageToken = res.data.nextPageToken ?? undefined;
  } while (pageToken);

  return out;
}

/** Friendly alias used by the page – filters to images only */
export async function listDriveImages(folderId: string): Promise<DriveItem[]> {
  const files = await listFolder(folderId);
  return files.filter((f) => f.mimeType?.startsWith("image/"));
}