import { useState } from "react";
import { format } from "date-fns";
import CalendarGrid from "@/components/CalendarGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ScalpLogForm, { type ScalpLogData } from "@/components/ScalpLogForm";
import EnhancedWashLogForm, { type EnhancedWashLogData } from "@/components/EnhancedWashLogForm";
import OilingLogForm, { type OilingLogData } from "@/components/OilingLogForm";
import {
  getScalpLogs,
  getWashLogs,
  getOilingLogs,
  getScalpLog,
  getWashLog,
  getOilingLog,
  saveScalpLog,
  saveWashLog,
  saveOilingLog,
  parseDateKey,
} from "@/lib/storage";

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [scalpDialogOpen, setScalpDialogOpen] = useState(false);
  const [washDialogOpen, setWashDialogOpen] = useState(false);
  const [oilingDialogOpen, setOilingDialogOpen] = useState(false);
  const [dataVersion, setDataVersion] = useState(0);

  // Get all logs from storage
  const scalpLogs = getScalpLogs();
  const washLogs = getWashLogs();
  const oilingLogs = getOilingLogs();

  // Convert storage logs to DayLog format for calendar
  const calendarLogs = Object.keys({
    ...scalpLogs,
    ...washLogs,
    ...oilingLogs,
  }).map(dateKey => ({
    date: parseDateKey(dateKey),
    hasScalpLog: !!scalpLogs[dateKey],
    hasWashLog: !!washLogs[dateKey],
    hasOilingLog: !!oilingLogs[dateKey],
  }));

  // Get logs for selected date
  const selectedScalpLog = getScalpLog(selectedDate);
  const selectedWashLog = getWashLog(selectedDate);
  const selectedOilingLog = getOilingLog(selectedDate);

  return (
    <div className="pb-20 px-4 max-w-md mx-auto">
      <div className="py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Calendar</h1>
          <p className="text-sm text-muted-foreground">
            View and manage your daily logs
          </p>
        </div>

        <CalendarGrid
          logs={calendarLogs}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />

        {/* Selected Date Info */}
        <Card data-testid="card-selected-date">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4" data-testid="text-selected-date">
              {format(selectedDate, "EEEE, MMMM d, yyyy")}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Scalp Condition</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedScalpLog ? "Logged" : "Not logged"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="button-edit-scalp"
                  onClick={() => setScalpDialogOpen(true)}
                >
                  {selectedScalpLog ? "View" : "Add"}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Hair Washing</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedWashLog ? (
                      selectedWashLog.washType === "none" ? "Did not wash" : "Washed"
                    ) : "Not logged"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="button-edit-wash"
                  onClick={() => setWashDialogOpen(true)}
                >
                  {selectedWashLog ? "View" : "Add"}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Scalp Oiling</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOilingLog ? "Logged" : "Not logged"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="button-edit-oiling"
                  onClick={() => setOilingDialogOpen(true)}
                >
                  {selectedOilingLog ? "View" : "Add"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scalp Log Dialog */}
      <Dialog open={scalpDialogOpen} onOpenChange={setScalpDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {format(selectedDate, "MMM d, yyyy")} - Scalp Log
            </DialogTitle>
          </DialogHeader>
          <ScalpLogForm
            onSave={(data: ScalpLogData) => {
              saveScalpLog(selectedDate, {
                itchLevel: data.itchLevel,
                flakesSeverity: data.flakesSeverity,
                oilinessLevel: data.oilinessLevel,
                hairShedding: data.hairShedding,
                notes: data.notes || null,
              });
              setScalpDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={selectedScalpLog ? {
              itchLevel: selectedScalpLog.itchLevel,
              flakesSeverity: selectedScalpLog.flakesSeverity,
              oilinessLevel: selectedScalpLog.oilinessLevel,
              hairShedding: selectedScalpLog.hairShedding,
              notes: selectedScalpLog.notes || "",
            } : undefined}
          />
        </DialogContent>
      </Dialog>

      {/* Wash Log Dialog */}
      <Dialog open={washDialogOpen} onOpenChange={setWashDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {format(selectedDate, "MMM d, yyyy")} - Wash Log
            </DialogTitle>
          </DialogHeader>
          <EnhancedWashLogForm
            onSave={(data: EnhancedWashLogData) => {
              saveWashLog(selectedDate, {
                washType: data.washType,
                usedConditioner: data.usedConditioner ? 1 : 0,
              });
              setWashDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={selectedWashLog ? {
              washType: selectedWashLog.washType as any,
              usedConditioner: selectedWashLog.usedConditioner === 1,
            } : undefined}
          />
        </DialogContent>
      </Dialog>

      {/* Oiling Log Dialog */}
      <Dialog open={oilingDialogOpen} onOpenChange={setOilingDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {format(selectedDate, "MMM d, yyyy")} - Oiling Log
            </DialogTitle>
          </DialogHeader>
          <OilingLogForm
            onSave={(data: OilingLogData) => {
              saveOilingLog(selectedDate, {
                oilingLevel: data.oilingLevel,
                oilUsed: data.oilUsed,
              });
              setOilingDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={selectedOilingLog ? {
              oilingLevel: selectedOilingLog.oilingLevel,
              oilUsed: selectedOilingLog.oilUsed,
            } : undefined}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
