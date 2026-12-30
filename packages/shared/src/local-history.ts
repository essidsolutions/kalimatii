export const localHistorySchemaVersion = 1;

export type LocalActivityCounts = {
  activities: number;
  routines: number;
};

export type SavedRoutine = {
  id: string;
  stepIds: string[];
};

export type LocalHistory = {
  enabled: boolean;
  schemaVersion: number;
  activityCounts: LocalActivityCounts;
  savedRoutines: SavedRoutine[];
};

export function createDefaultLocalHistory(): LocalHistory {
  return {
    enabled: false,
    schemaVersion: localHistorySchemaVersion,
    activityCounts: { activities: 0, routines: 0 },
    savedRoutines: []
  };
}

export function migrateLocalHistory(value: unknown): LocalHistory {
  if (!value || typeof value !== "object") return createDefaultLocalHistory();
  const record = value as Partial<LocalHistory>;
  return {
    enabled: record.enabled === true,
    schemaVersion: localHistorySchemaVersion,
    activityCounts: {
      activities: typeof record.activityCounts?.activities === "number" ? record.activityCounts.activities : 0,
      routines: typeof record.activityCounts?.routines === "number" ? record.activityCounts.routines : 0
    },
    savedRoutines: Array.isArray(record.savedRoutines)
      ? record.savedRoutines.filter((routine) =>
          typeof routine.id === "string" && Array.isArray(routine.stepIds)
        )
      : []
  };
}
