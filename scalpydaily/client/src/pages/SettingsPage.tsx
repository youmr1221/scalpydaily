import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, Download, Upload, Trash2, Sun } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import {
  getScalpLogs,
  getWashLogs,
  getOilingLogs,
  getUserPreferences,
  saveUserPreferences,
  clearAllData,
  importAllData,
  parseDateKey,
} from "@/lib/storage";
import { requestNotificationPermission as requestPermission } from "@/lib/notifications";

export default function SettingsPage() {
  const { toast } = useToast();
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [scalpReminderEnabled, setScalpReminderEnabled] = useState(true);
  const [washReminderEnabled, setWashReminderEnabled] = useState(true);
  const [scalpReminderTime, setScalpReminderTime] = useState("09:00");
  const [washReminderTime, setWashReminderTime] = useState("20:00");
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  // Load preferences on mount
  useEffect(() => {
    const prefs = getUserPreferences();
    setScalpReminderEnabled(prefs.scalpReminderEnabled === 1);
    setWashReminderEnabled(prefs.washReminderEnabled === 1);
    setScalpReminderTime(prefs.scalpReminderTime);
    setWashReminderTime(prefs.washReminderTime);
    setPreferencesLoaded(true);
  }, []);

  // Save preferences when they change (only after initial load)
  useEffect(() => {
    if (!preferencesLoaded) return;
    
    saveUserPreferences({
      scalpReminderEnabled: scalpReminderEnabled ? 1 : 0,
      scalpReminderTime,
      washReminderEnabled: washReminderEnabled ? 1 : 0,
      washReminderTime,
    });
  }, [scalpReminderEnabled, scalpReminderTime, washReminderEnabled, washReminderTime, preferencesLoaded]);

  const requestNotificationPermission = async () => {
    const granted = await requestPermission();
    if (granted) {
      toast({
        title: "Notifications enabled",
        description: "You'll receive daily reminders at the set times.",
      });
    } else {
      toast({
        title: "Notifications blocked",
        description: "Please enable notifications in your browser settings.",
        variant: "destructive",
      });
    }
  };

  const handleExportData = () => {
    const scalpLogs = getScalpLogs();
    const washLogs = getWashLogs();
    const oilingLogs = getOilingLogs();
    const preferences = getUserPreferences();

    // Combine all logs by date
    const allDates = new Set([
      ...Object.keys(scalpLogs),
      ...Object.keys(washLogs),
      ...Object.keys(oilingLogs),
    ]);

    const exportData = Array.from(allDates)
      .sort()
      .map(dateKey => {
        const date = parseDateKey(dateKey);
        return {
          date: dateKey,
          dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'long' }),
          scalpCondition: scalpLogs[dateKey] ? {
            itchLevel: scalpLogs[dateKey].itchLevel,
            flakesSeverity: scalpLogs[dateKey].flakesSeverity,
            oilinessLevel: scalpLogs[dateKey].oilinessLevel,
            hairShedding: scalpLogs[dateKey].hairShedding,
            notes: scalpLogs[dateKey].notes || "",
          } : null,
          hairWashing: washLogs[dateKey] ? {
            washType: washLogs[dateKey].washType,
            usedConditioner: washLogs[dateKey].usedConditioner === 1,
          } : null,
          scalpOiling: oilingLogs[dateKey] ? {
            oilingLevel: oilingLogs[dateKey].oilingLevel,
            oilUsed: oilingLogs[dateKey].oilUsed,
          } : null,
        };
      });

    const data = {
      exportDate: new Date().toISOString(),
      version: "1.0.0",
      totalLogs: exportData.length,
      preferences: {
        scalpReminderEnabled: preferences.scalpReminderEnabled === 1,
        scalpReminderTime: preferences.scalpReminderTime,
        washReminderEnabled: preferences.washReminderEnabled === 1,
        washReminderTime: preferences.washReminderTime,
      },
      logs: exportData,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `scalp-tracker-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Data exported",
      description: `${exportData.length} days of logs downloaded successfully.`,
    });
  };

  const handleImportData = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const text = await file.text();
          const data = JSON.parse(text);

          if (!data.logs || !Array.isArray(data.logs)) {
            throw new Error("Invalid data format");
          }

          // Convert import data to storage format
          const scalpLogs: Record<string, any> = {};
          const washLogs: Record<string, any> = {};
          const oilingLogs: Record<string, any> = {};

          data.logs.forEach((log: any) => {
            if (log.scalpCondition) {
              scalpLogs[log.date] = {
                id: crypto.randomUUID(),
                date: log.date,
                itchLevel: log.scalpCondition.itchLevel,
                flakesSeverity: log.scalpCondition.flakesSeverity,
                oilinessLevel: log.scalpCondition.oilinessLevel,
                hairShedding: log.scalpCondition.hairShedding,
                notes: log.scalpCondition.notes || null,
              };
            }
            if (log.hairWashing) {
              washLogs[log.date] = {
                id: crypto.randomUUID(),
                date: log.date,
                washType: log.hairWashing.washType,
                usedConditioner: log.hairWashing.usedConditioner ? 1 : 0,
              };
            }
            if (log.scalpOiling) {
              oilingLogs[log.date] = {
                id: crypto.randomUUID(),
                date: log.date,
                oilingLevel: log.scalpOiling.oilingLevel,
                oilUsed: log.scalpOiling.oilUsed,
              };
            }
          });

          importAllData(scalpLogs, washLogs, oilingLogs);

          // Import preferences if available
          if (data.preferences) {
            saveUserPreferences({
              scalpReminderEnabled: data.preferences.scalpReminderEnabled ? 1 : 0,
              scalpReminderTime: data.preferences.scalpReminderTime,
              washReminderEnabled: data.preferences.washReminderEnabled ? 1 : 0,
              washReminderTime: data.preferences.washReminderTime,
            });
          }

          toast({
            title: "Data imported",
            description: `Successfully imported ${data.logs.length} days of logs.`,
          });

          // Reload the page to refresh all data
          window.location.reload();
        } catch (error) {
          toast({
            title: "Import failed",
            description: "Invalid file format or corrupted data.",
            variant: "destructive",
          });
        }
      }
    };
    input.click();
  };

  const handleClearData = () => {
    clearAllData();
    setClearDialogOpen(false);
    toast({
      title: "Data cleared",
      description: "All your logs have been deleted.",
    });
    
    // Reload the page to refresh all data
    window.location.reload();
  };

  const handleTestNotification = () => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Scalp Tracker Reminder", {
        body: "Time to log your scalp condition!",
        icon: "/icon.png",
      });
      toast({
        title: "Test notification sent",
        description: "Check your notifications.",
      });
    } else {
      requestNotificationPermission();
    }
  };

  return (
    <div className="pb-20 px-4 max-w-md mx-auto">
      <div className="py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage notifications and data
          </p>
        </div>

        {/* Notifications */}
        <Card data-testid="card-notifications">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="scalp-reminder">Morning Scalp Reminder</Label>
                  <p className="text-sm text-muted-foreground">
                    Daily reminder to log scalp condition
                  </p>
                </div>
                <Switch
                  id="scalp-reminder"
                  data-testid="switch-scalp-reminder"
                  checked={scalpReminderEnabled}
                  onCheckedChange={setScalpReminderEnabled}
                />
              </div>

              {scalpReminderEnabled && (
                <div className="ml-6 space-y-2">
                  <Label htmlFor="scalp-time" className="flex items-center gap-2">
                    <Sun className="w-3 h-3" />
                    Time
                  </Label>
                  <Input
                    id="scalp-time"
                    type="time"
                    data-testid="input-scalp-time"
                    value={scalpReminderTime}
                    onChange={(e) => setScalpReminderTime(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="wash-reminder">Evening Wash Reminder</Label>
                  <p className="text-sm text-muted-foreground">
                    Daily reminder to log hair washing
                  </p>
                </div>
                <Switch
                  id="wash-reminder"
                  data-testid="switch-wash-reminder"
                  checked={washReminderEnabled}
                  onCheckedChange={setWashReminderEnabled}
                />
              </div>

              {washReminderEnabled && (
                <div className="ml-6 space-y-2">
                  <Label htmlFor="wash-time" className="flex items-center gap-2">
                    <Bell className="w-3 h-3" />
                    Time
                  </Label>
                  <Input
                    id="wash-time"
                    type="time"
                    data-testid="input-wash-time"
                    value={washReminderTime}
                    onChange={(e) => setWashReminderTime(e.target.value)}
                  />
                </div>
              )}
            </div>

            <Button
              variant="outline"
              className="w-full"
              data-testid="button-test-notification"
              onClick={handleTestNotification}
            >
              <Bell className="w-4 h-4 mr-2" />
              Test Notification
            </Button>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card data-testid="card-data-management">
          <CardHeader>
            <CardTitle className="text-base">Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              data-testid="button-export-data"
              onClick={handleExportData}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start"
              data-testid="button-import-data"
              onClick={handleImportData}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </Button>

            <Button
              variant="destructive"
              className="w-full justify-start"
              data-testid="button-clear-data"
              onClick={() => setClearDialogOpen(true)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All Data
            </Button>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <h3 className="font-semibold">Scalp Tracker</h3>
              <p className="text-sm text-muted-foreground">Version 1.0.0</p>
              <p className="text-xs text-muted-foreground">
                Track your scalp health daily
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clear Data Confirmation Dialog */}
      <AlertDialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete all your
              scalp logs and washing records from your device.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-clear">Cancel</AlertDialogCancel>
            <AlertDialogAction
              data-testid="button-confirm-clear"
              onClick={handleClearData}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete All Data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
