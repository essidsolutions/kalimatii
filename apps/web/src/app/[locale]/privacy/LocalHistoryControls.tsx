"use client";

import { useEffect, useState } from "react";
import { createDefaultLocalHistory, type LocalHistory } from "@kalimatii/shared";
import { deleteLocalHistory, readLocalHistory, writeLocalHistory } from "../../../lib/local-history";

export function LocalHistoryControls() {
  const [history, setHistory] = useState<LocalHistory>(createDefaultLocalHistory());
  const [status, setStatus] = useState("");

  useEffect(() => {
    readLocalHistory().then(setHistory).catch(() => setStatus("Local storage unavailable"));
  }, []);

  async function enable(enabled: boolean) {
    const next = { ...history, enabled };
    try {
      await writeLocalHistory(next);
      setHistory(next);
      setStatus(enabled ? "Local activity history enabled" : "Local activity history disabled");
    } catch {
      setStatus("Local storage blocked");
    }
  }

  async function remove() {
    try {
      await deleteLocalHistory();
      setHistory(createDefaultLocalHistory());
      setStatus("Local activity history deleted");
    } catch {
      setStatus("Local storage blocked");
    }
  }

  return (
    <div>
      <p role="status">{status}</p>
      <p>Shared-device risk: this device may retain opt-in activity counts and routines.</p>
      <button type="button" className="min-h-12 rounded-lg border-2 px-4 py-3" onClick={() => enable(!history.enabled)}>
        {history.enabled ? "Disable" : "Enable"} local history
      </button>
      <button type="button" className="ms-2 mt-2 min-h-12 rounded-lg border-2 px-4 py-3" onClick={remove}>
        Delete local history
      </button>
      <p className="mt-4">Activity counts: {history.activityCounts.activities} · Routines: {history.activityCounts.routines}</p>
    </div>
  );
}
