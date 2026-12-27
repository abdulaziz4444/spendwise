"use client";

import { useEffect, useState } from "react";

export default function FlashMessage({ message, duration = 4000 }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // 1. Remove ?saved=1 from the URL so a refresh doesn't show it again.
    //    Uses the native History API, so the server page doesn't reload.
    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    window.history.replaceState(null, "", url.pathname + url.search);

    // 2. Hide automatically after `duration` ms.
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-4 flex items-center justify-between rounded-md bg-secondary p-3 text-sm font-medium text-primary"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss message"
        className="ml-4 rounded px-2 hover:bg-foreground/10"
      >
        ×
      </button>
    </div>
  );
}