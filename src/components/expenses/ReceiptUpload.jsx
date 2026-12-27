"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { attachReceipt } from "@/lib/actions/receipts";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ReceiptUpload({ userId, expenseId, hasReceipt }) {
  const [error, setError] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  async function handleChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG or WebP images are allowed.");
      return;
    }

    if (file.size > MAX_SIZE) {
      setError("The image must be 5 MB or smaller.");
      return;
    }

    setIsUploading(true);

    const supabase = createClient();
    const { error: uploadError } = await supabase.storage
      .from("receipts")
      .upload(`${userId}/${expenseId}`, file, {
        upsert: true,
        contentType: file.type,
      });

    if (uploadError) {
      console.error("Receipt upload failed:", uploadError);
      setError("Upload failed. Please try again.");
      setIsUploading(false);
      return;
    }

    const result = await attachReceipt(expenseId);
    if (result.error) {
      setError(result.error);
    }

    setIsUploading(false);
    event.target.value = "";
    router.refresh();
  }

  return (
    <div className="mt-3 space-y-2">
      <label className="inline-block cursor-pointer rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-muted has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
        {isUploading
          ? "Uploading..."
          : hasReceipt
            ? "Replace receipt"
            : "Upload receipt"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          disabled={isUploading}
          className="sr-only"
        />
      </label>
      <p className="text-xs text-muted-foreground">JPG, PNG or WebP, up to 5 MB.</p>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}