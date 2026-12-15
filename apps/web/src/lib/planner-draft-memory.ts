export interface PlannerDraftSnapshot {
  fields: Record<string, string>;
  editedFields: string[];
}

// Ephemeral RAM-only module store. Zero localStorage, sessionStorage, cookies,
// or server persistence so unfinished enquiry PII stays strictly in memory across
// soft Next.js locale transitions and vanishes on full page reload or tab close.
const memoryDrafts = new Map<string, PlannerDraftSnapshot>();

export const customDraftKey = (scope: string) =>
  `purpose:custom:${scope || "open"}`;

export const readPlannerDraft = (
  key: string
): PlannerDraftSnapshot | undefined => {
  const existing = memoryDrafts.get(key);

  if (existing === undefined) {
    return undefined;
  }

  return {
    fields: { ...existing.fields },
    editedFields: [...existing.editedFields],
  };
};

export const writePlannerDraft = (
  key: string,
  snapshot: PlannerDraftSnapshot
): void => {
  memoryDrafts.set(key, {
    fields: { ...snapshot.fields },
    editedFields: [...new Set(snapshot.editedFields)],
  });
};

export const updatePlannerDraftField = (
  key: string,
  field: string,
  value: string,
  edited = true
): PlannerDraftSnapshot => {
  const current = memoryDrafts.get(key);

  const fields = {
    ...current?.fields,
    [field]: value,
  };

  const editedSet = new Set(current?.editedFields);

  if (edited) {
    editedSet.add(field);
  }

  const next: PlannerDraftSnapshot = {
    fields,
    editedFields: [...editedSet],
  };

  memoryDrafts.set(key, next);

  return {
    fields: { ...next.fields },
    editedFields: [...next.editedFields],
  };
};

export const clearPlannerDraft = (key: string): void => {
  memoryDrafts.delete(key);
};

export const clearAllPlannerDrafts = (): void => {
  memoryDrafts.clear();
};
