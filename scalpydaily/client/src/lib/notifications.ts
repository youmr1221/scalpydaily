import { getUserPreferences, getScalpLog, getWashLog, formatDateKey } from "./storage";

const LAST_SCALP_REMINDER_KEY = "scalpTracker_lastScalpReminder";
const LAST_WASH_REMINDER_KEY = "scalpTracker_lastWashReminder";

// Check if we should show a scalp reminder
export function shouldShowScalpReminder(): boolean {
  const prefs = getUserPreferences();
  if (prefs.scalpReminderEnabled !== 1) return false;

  const today = new Date();
  const todayKey = formatDateKey(today);
  
  // Check if already logged today
  const scalpLog = getScalpLog(today);
  if (scalpLog) return false;

  // Check if we already showed a reminder today
  const lastReminder = localStorage.getItem(LAST_SCALP_REMINDER_KEY);
  if (lastReminder === todayKey) return false;

  // Check if current time is past the reminder time
  const now = new Date();
  const [hours, minutes] = prefs.scalpReminderTime.split(':').map(Number);
  const reminderTime = new Date(today);
  reminderTime.setHours(hours, minutes, 0, 0);

  return now >= reminderTime;
}

// Check if we should show a wash reminder
export function shouldShowWashReminder(): boolean {
  const prefs = getUserPreferences();
  if (prefs.washReminderEnabled !== 1) return false;

  const today = new Date();
  const todayKey = formatDateKey(today);
  
  // Check if already logged today
  const washLog = getWashLog(today);
  if (washLog) return false;

  // Check if we already showed a reminder today
  const lastReminder = localStorage.getItem(LAST_WASH_REMINDER_KEY);
  if (lastReminder === todayKey) return false;

  // Check if current time is past the reminder time
  const now = new Date();
  const [hours, minutes] = prefs.washReminderTime.split(':').map(Number);
  const reminderTime = new Date(today);
  reminderTime.setHours(hours, minutes, 0, 0);

  return now >= reminderTime;
}

// Show scalp reminder notification
export function showScalpReminder(): void {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Scalp Tracker Reminder", {
      body: "Time to log your scalp condition!",
      icon: "/icon.png",
      tag: "scalp-reminder",
    });

    const todayKey = formatDateKey(new Date());
    localStorage.setItem(LAST_SCALP_REMINDER_KEY, todayKey);
  }
}

// Show wash reminder notification
export function showWashReminder(): void {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Scalp Tracker Reminder", {
      body: "Time to log your hair washing routine!",
      icon: "/icon.png",
      tag: "wash-reminder",
    });

    const todayKey = formatDateKey(new Date());
    localStorage.setItem(LAST_WASH_REMINDER_KEY, todayKey);
  }
}

// Request notification permission
export async function requestNotificationPermission(): Promise<boolean> {
  if ("Notification" in window) {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
}

// Check and show reminders if needed
export function checkAndShowReminders(): void {
  if (shouldShowScalpReminder()) {
    showScalpReminder();
  }
  if (shouldShowWashReminder()) {
    showWashReminder();
  }
}
