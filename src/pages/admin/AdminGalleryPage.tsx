import React, { useState, useEffect } from "react";
import { uploadToCloudinary } from "../../lib/cloudinary";
import { getGalleryItems, createGalleryItem } from "../../lib/api";
import { toast } from "sonner";
import type { UploadResult } from "../../lib/cloudinary";

interface GalleryItem {
  id: string;
  type: "before" | "after" | "ongoing";
  url: string;
}

export const AdminGalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [type, setType] = useState<GalleryItem["type"]>("before");

  useEffect(() => {
    fetchGalleryItems();
  }, []);

  const fetchGalleryItems = async () => {
    try {
      const data = await getGalleryItems();
      setItems(data);
    } catch (error: any) {
      toast.error("Failed to fetch gallery items: " + error.message);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
    e.target.value = "";
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    try {
      const res: UploadResult = await uploadToCloudinary(
        file,
        file.type.startsWith("video") ? "video" : "image"
      );

      // Save to backend
      await createGalleryItem({
        type,
        url: res.secure_url,
      });

      toast.success("Gallery item uploaded successfully");
      await fetchGalleryItems(); // Refresh the list
    } catch (err: any) {
      console.error(err);
      toast.error("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const filtered = (kind: GalleryItem["type"]) =>
    items.filter((i) => i.type === kind);

  return (
    <div className="space-y-6 text-sm">
      <h2 className="text-lg font-semibold text-shell">
        Gallery – Before & After / Ongoing
      </h2>

      {/* upload controls */}
      <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-ink-soft p-4">
        <select
          className="rounded-full border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none"
          value={type}
          onChange={(e) => setType(e.target.value as GalleryItem["type"])}
        >
          <option value="before">Before Wash</option>
          <option value="after">After Wash</option>
          <option value="ongoing">Ongoing Service</option>
        </select>
        <div
          className="border-dashed border-2 rounded-2xl p-6 text-center"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          Drag & Drop images/videos here
        </div>
        <label className="cursor-pointer rounded-full bg-primary px-4 py-2 text-xs font-semibold text-shell hover:bg-primary-light">
          {uploading ? "Uploading..." : "Upload Image/Video"}
          <input
            type="file"
            className="hidden"
            accept="image/*,video/*"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {/* three tabs – simple stacked display */}
      <div className="grid gap-6 lg:grid-cols-3">
        {(["before", "after", "ongoing"] as const).map((kind) => (
          <div
            key={kind}
            className="rounded-2xl bg-ink-soft p-3 space-y-2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-shell/60">
              {kind === "before"
                ? "Before Wash"
                : kind === "after"
                ? "After Wash"
                : "Ongoing Work"}
            </p>
            <div className="grid gap-2">
              {filtered(kind).map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-ink-soft bg-ink"
                >
                  {item.url.match(/\.mp4|\.mov|\.webm/i) ? (
                    <video
                      src={item.url}
                      controls
                      className="w-full"
                    />
                  ) : (
                    <img
                      src={item.url}
                      className="w-full object-cover"
                    />
                  )}
                </div>
              ))}
              {filtered(kind).length === 0 && (
                <p className="text-xs text-shell/60">
                  No {kind} media yet.
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};