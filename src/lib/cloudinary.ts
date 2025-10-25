// src/lib/cloudinary.ts
import "server-only";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure: true,
  timeout: 60000, // ← increase to 60s
});

export type UploadResult = {
  public_id: string;
  format: string;
  width: number;
  height: number;
  secure_url: string;
};

export function uploadBufferToCloudinary(buf: Buffer, filename?: string) {
  return new Promise<UploadResult>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "mpm-studios",
        resource_type: "image",
        use_filename: true,
        unique_filename: true,
        filename_override: filename,
      },
      (err, res) => (err || !res ? reject(err) : resolve(res as UploadResult))
    );
    stream.end(buf);
  });
}