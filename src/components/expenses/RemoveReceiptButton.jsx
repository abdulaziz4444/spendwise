"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { removeReceipt } from "@/lib/actions/receipts";

export default function RemoveReceiptButton({ expenseId }) {
  const [isRemoving, setIsRemoving] = useState(false);
  const router = useRouter();

  async function handleClick() {
    if (!window.confirm("Remove this receipt?")) return;
    setIsRemoving(true);
    const { error } = await removeReceipt(expenseId);
    setIsRemoving(false);

    if (error) {
      window.alert(error);
      return;
    }

    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isRemoving}
      className="ml-4 text-sm text-destructive hover:underline disabled:opacity-50"
    >
      {isRemoving ? "Removing..." : "Remove receipt"}
    </button>
  );
}