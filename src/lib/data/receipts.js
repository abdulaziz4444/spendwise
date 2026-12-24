import "server-only";

import { createClient } from "@/lib/supabase/server";

export async function getReceiptUrl(path) {
  if (!path) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from("receipts")
    .createSignedUrl(path, 60 * 10);

  if (error) {
    console.error("getReceiptUrl failed:", error);
    return null;
  }

  return data.signedUrl;
}

