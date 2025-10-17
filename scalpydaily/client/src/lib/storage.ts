import type { ScalpLog, WashLog, OilingLog, UserPreferences } from "@shared/schema";

const STORAGE_KEYS = {
  SCALP_LOGS: "scalpTracker_scalpLogs",
  WASH_LOGS: "scalpTracker_washLogs",
  OILING_LOGS: "scalpTracker_oilingLogs",
  USER_PREFERENCES: "scalpTracker_preferences",
} as const;

// Helper to format date as YYYY-MM-DD in local timezone
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper to parse date key to local midnight
export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Scalp Logs
export function getScalpLogs(): Record<string, ScalpLog> {
  const data = localStorage.getItem(STORAGE_KEYS.SCALP_LOGS);
  return data ? JSON.parse(data) : {};
}

export function getScalpLog(date: Date): ScalpLog | null {
  const logs = getScalpLogs();
  const dateKey = formatDateKey(date);
  return logs[dateKey] || null;
}

export function saveScalpLog(date: Date, log: Omit<ScalpLog, 'id' | 'date'>): ScalpLog {
  const logs = getScalpLogs();
  const dateKey = formatDateKey(date);
  const newLog: ScalpLog = {
    id: crypto.randomUUID(),
    date: dateKey,
    ...log,
  };
  logs[dateKey] = newLog;
  localStorage.setItem(STORAGE_KEYS.SCALP_LOGS, JSON.stringify(logs));
  return newLog;
}

export function deleteScalpLog(date: Date): void {
  const logs = getScalpLogs();
  const dateKey = formatDateKey(date);
  delete logs[dateKey];
  localStorage.setItem(STORAGE_KEYS.SCALP_LOGS, JSON.stringify(logs));
}

// Wash Logs
export function getWashLogs(): Record<string, WashLog> {
  const data = localStorage.getItem(STORAGE_KEYS.WASH_LOGS);
  return data ? JSON.parse(data) : {};
}

export function getWashLog(date: Date): WashLog | null {
  const logs = getWashLogs();
  const dateKey = formatDateKey(date);
  return logs[dateKey] || null;
}

export function saveWashLog(date: Date, log: Omit<WashLog, 'id' | 'date'>): WashLog {
  const logs = getWashLogs();
  const dateKey = formatDateKey(date);
  const newLog: WashLog = {
    id: crypto.randomUUID(),
    date: dateKey,
    ...log,
  };
  logs[dateKey] = newLog;
  localStorage.setItem(STORAGE_KEYS.WASH_LOGS, JSON.stringify(logs));
  return newLog;
}

export function deleteWashLog(date: Date): void {
  const logs = getWashLogs();
  const dateKey = formatDateKey(date);
  delete logs[dateKey];
  localStorage.setItem(STORAGE_KEYS.WASH_LOGS, JSON.stringify(logs));
}

// Oiling Logs
export function getOilingLogs(): Record<string, OilingLog> {
  const data = localStorage.getItem(STORAGE_KEYS.OILING_LOGS);
  return data ? JSON.parse(data) : {};
}

export function getOilingLog(date: Date): OilingLog | null {
  const logs = getOilingLogs();
  const dateKey = formatDateKey(date);
  return logs[dateKey] || null;
}

export function saveOilingLog(date: Date, log: Omit<OilingLog, 'id' | 'date'>): OilingLog {
  const logs = getOilingLogs();
  const dateKey = formatDateKey(date);
  const newLog: OilingLog = {
    id: crypto.randomUUID(),
    date: dateKey,
    ...log,
  };
  logs[dateKey] = newLog;
  localStorage.setItem(STORAGE_KEYS.OILING_LOGS, JSON.stringify(logs));
  return newLog;
}

export function deleteOilingLog(date: Date): void {
  const logs = getOilingLogs();
  const dateKey = formatDateKey(date);
  delete logs[dateKey];
  localStorage.setItem(STORAGE_KEYS.OILING_LOGS, JSON.stringify(logs));
}

// User Preferences
export function getUserPreferences(): UserPreferences {
  const data = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
  return data ? JSON.parse(data) : {
    id: crypto.randomUUID(),
    scalpReminderEnabled: 1,
    scalpReminderTime: "09:00",
    washReminderEnabled: 1,
    washReminderTime: "20:00",
  };
}

export function saveUserPreferences(preferences: Partial<UserPreferences>): UserPreferences {
  const current = getUserPreferences();
  const updated = { ...current, ...preferences };
  localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(updated));
  return updated;
}

// Export all data
export function exportAllData() {
  const scalpLogs = getScalpLogs();
  const washLogs = getWashLogs();
  const oilingLogs = getOilingLogs();
  const preferences = getUserPreferences();

  // Organize by date
  const allDates = new Set([
    ...Object.keys(scalpLogs),
    ...Object.keys(washLogs),
    ...Object.keys(oilingLogs),
  ]);

  const exportData = {
    exportDate: new Date().toISOString(),
    preferences,
    dailyLogs: Array.from(allDates).sort().map(date => ({
      date,
      scalpLog: scalpLogs[date] || null,
      washLog: washLogs[date] || null,
      oilingLog: oilingLogs[date] || null,
    })),
    summary: {
      totalDays: allDates.size,
      scalpLogsCount: Object.keys(scalpLogs).length,
      washLogsCount: Object.keys(washLogs).length,
      oilingLogsCount: Object.keys(oilingLogs).length,
    },
  };

  return exportData;
}

// Import data
export function importData(data: any): void {
  if (data.dailyLogs && Array.isArray(data.dailyLogs)) {
    const scalpLogs: Record<string, ScalpLog> = {};
    const washLogs: Record<string, WashLog> = {};
    const oilingLogs: Record<string, OilingLog> = {};

    data.dailyLogs.forEach((dayLog: any) => {
      if (dayLog.scalpLog) {
        scalpLogs[dayLog.date] = dayLog.scalpLog;
      }
      if (dayLog.washLog) {
        washLogs[dayLog.date] = dayLog.washLog;
      }
      if (dayLog.oilingLog) {
        oilingLogs[dayLog.date] = dayLog.oilingLog;
      }
    });

    localStorage.setItem(STORAGE_KEYS.SCALP_LOGS, JSON.stringify(scalpLogs));
    localStorage.setItem(STORAGE_KEYS.WASH_LOGS, JSON.stringify(washLogs));
    localStorage.setItem(STORAGE_KEYS.OILING_LOGS, JSON.stringify(oilingLogs));
  }

  if (data.preferences) {
    localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(data.preferences));
  }
}

// Import all data (raw format)
export function importAllData(
  scalpLogs: Record<string, any>,
  washLogs: Record<string, any>,
  oilingLogs: Record<string, any>
): void {
  localStorage.setItem(STORAGE_KEYS.SCALP_LOGS, JSON.stringify(scalpLogs));
  localStorage.setItem(STORAGE_KEYS.WASH_LOGS, JSON.stringify(washLogs));
  localStorage.setItem(STORAGE_KEYS.OILING_LOGS, JSON.stringify(oilingLogs));
}

// Clear all data
export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEYS.SCALP_LOGS);
  localStorage.removeItem(STORAGE_KEYS.WASH_LOGS);
  localStorage.removeItem(STORAGE_KEYS.OILING_LOGS);
  localStorage.removeItem(STORAGE_KEYS.USER_PREFERENCES);
}
