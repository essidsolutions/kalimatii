"use client";

import { useEffect, useState } from "react";

export function OfflineStatus() {
  const [offline, setOffline] = useState(false);
  const [swStatus, setSwStatus] = useState("Checking offline access");

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").then(() => setSwStatus("Offline support ready")).catch(() =>
        setSwStatus("Offline support unavailable")
      );
    }
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <aside data-screen-only="true" aria-live="polite" className="border-b p-2 text-sm">
      {offline ? "Offline mode" : swStatus}
      {offline ? (
        <button type="button" className="ms-3 underline" onClick={() => location.reload()}>
          Retry
        </button>
      ) : null}
    </aside>
  );
}
