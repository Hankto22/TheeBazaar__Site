// Simple unsigned Cloudinary upload helper
// Put your keys in Vite env: VITE_CLOUDINARY_CLOUD_NAME, VITE_CLOUDINARY_PRESET

export type CloudinaryResourceType = "image" | "video" | "auto";

export interface UploadResult {
  url: string;
  public_id: string;
  secure_url: string;
  resource_type: string;
}

export async function uploadToCloudinary(
  file: File,
  resourceType: CloudinaryResourceType = "auto"
): Promise<UploadResult> {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const preset = import.meta.env.VITE_CLOUDINARY_PRESET;

  if (!cloudName || !preset) {
    throw new Error("Cloudinary env variables not set");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", preset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Cloudinary upload failed");
  }

  return (await res.json()) as UploadResult;
}