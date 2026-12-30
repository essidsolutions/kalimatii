import * as SQLite from "expo-sqlite";
import { createDefaultLocalHistory, localHistorySchemaVersion, migrateLocalHistory, type LocalHistory } from "@kalimatii/shared";

export async function readNativeLocalHistory(): Promise<LocalHistory> {
  const db = await SQLite.openDatabaseAsync("kalimatii-local-history.db");
  await db.execAsync("CREATE TABLE IF NOT EXISTS history (key TEXT PRIMARY KEY, value TEXT)");
  const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM history WHERE key = ?", ["current"]);
  if (!row) return createDefaultLocalHistory();
  return migrateLocalHistory(JSON.parse(row.value));
}

export async function writeNativeLocalHistory(history: LocalHistory): Promise<void> {
  const db = await SQLite.openDatabaseAsync("kalimatii-local-history.db");
  await db.execAsync("CREATE TABLE IF NOT EXISTS history (key TEXT PRIMARY KEY, value TEXT)");
  await db.runAsync(
    "INSERT INTO history (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    ["current", JSON.stringify({ ...history, schemaVersion: localHistorySchemaVersion })]
  );
}
