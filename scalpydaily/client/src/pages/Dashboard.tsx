import { useState } from "react";
import { format } from "date-fns";
import { CheckCircle2, Circle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import MetricCard from "@/components/MetricCard";
import ScalpLogForm, { type ScalpLogData } from "@/components/ScalpLogForm";
import EnhancedWashLogForm, { type EnhancedWashLogData } from "@/components/EnhancedWashLogForm";
import OilingLogForm, { type OilingLogData } from "@/components/OilingLogForm";
import WeeklyChart from "@/components/WeeklyChart";
import TrendPeriodSelector, { TrendPeriod } from "@/components/TrendPeriodSelector";
import { Sparkles, Scale, Droplet, TrendingDown } from "lucide-react";
import {
  getScalpLog,
  saveScalpLog,
  getWashLog,
  saveWashLog,
  getOilingLog,
  saveOilingLog,
} from "@/lib/storage";
import { getTrendData, calculateTrends } from "@/lib/trends";

export default function Dashboard() {
  const [scalpDialogOpen, setScalpDialogOpen] = useState(false);
  const [washDialogOpen, setWashDialogOpen] = useState(false);
  const [oilingDialogOpen, setOilingDialogOpen] = useState(false);
  const [trendPeriod, setTrendPeriod] = useState<TrendPeriod>("week");
  const [dataVersion, setDataVersion] = useState(0);

  const today = new Date();
  const todayScalpLog = getScalpLog(today);
  const todayWashLog = getWashLog(today);
  const todayOilingLog = getOilingLog(today);

  const hasScalpLog = todayScalpLog !== null;
  const hasWashLog = todayWashLog !== null;
  const hasOilingLog = todayOilingLog !== null;

  // Get trend data based on selected period - dataVersion forces recalculation
  const trendData = getTrendData(trendPeriod);
  const trends = calculateTrends(trendPeriod);

  // Separate data for charts
  const scalpMetricsData = trendData.map(d => ({
    day: d.day,
    itch: d.itch,
    flakes: d.flakes,
    oiliness: d.oiliness,
  }));

  const sheddingData = trendData.map(d => ({
    day: d.day,
    shedding: d.shedding,
  }));

  const washFrequencyData = trendData.map(d => ({
    day: d.day,
    washed: d.washed,
  }));

  return (
    <div className="pb-20 px-4 max-w-md mx-auto">
      <div className="py-6 space-y-6">
        {/* Today's Status */}
        <Card data-testid="card-today-status">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold" data-testid="text-today-date">
                  {format(today, "EEEE, MMM d")}
                </h2>
                <p className="text-sm text-muted-foreground">Today's Logs</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div className="flex items-center gap-3">
                    {hasScalpLog ? (
                      <CheckCircle2 className="w-5 h-5 text-chart-2" data-testid="icon-scalp-logged" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium">Scalp Condition</p>
                      <p className="text-xs text-muted-foreground">
                        {hasScalpLog ? "Logged" : "Not logged"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid="button-log-scalp"
                    onClick={() => setScalpDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {hasScalpLog ? "Edit" : "Log"}
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div className="flex items-center gap-3">
                    {hasWashLog ? (
                      <CheckCircle2 className="w-5 h-5 text-chart-2" data-testid="icon-wash-logged" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium">Hair Washing</p>
                      <p className="text-xs text-muted-foreground">
                        {hasWashLog ? "Logged" : "Not logged"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid="button-log-wash"
                    onClick={() => setWashDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {hasWashLog ? "Edit" : "Log"}
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div className="flex items-center gap-3">
                    {hasOilingLog ? (
                      <CheckCircle2 className="w-5 h-5 text-chart-2" data-testid="icon-oiling-logged" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium">Scalp Oiling</p>
                      <p className="text-xs text-muted-foreground">
                        {hasOilingLog ? "Logged" : "Not logged"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid="button-log-oiling"
                    onClick={() => setOilingDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {hasOilingLog ? "Edit" : "Log"}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Metrics */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Current Metrics</h3>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard
              label="Itch Level"
              value={todayScalpLog?.itchLevel ?? 0}
              max={10}
              trend={trends.itch.trend}
              trendValue={trends.itch.trendValue}
              icon={<Sparkles className="w-6 h-6" />}
            />
            <MetricCard
              label="Flakes"
              value={todayScalpLog?.flakesSeverity ?? 0}
              max={6}
              trend={trends.flakes.trend}
              trendValue={trends.flakes.trendValue}
              icon={<Scale className="w-6 h-6" />}
            />
            <MetricCard
              label="Oiliness"
              value={todayScalpLog?.oilinessLevel ?? 0}
              max={5}
              trend={trends.oiliness.trend}
              trendValue={trends.oiliness.trendValue}
              icon={<Droplet className="w-6 h-6" />}
            />
            <MetricCard
              label="Shedding"
              value={todayScalpLog?.hairShedding ?? 0}
              unit="hairs"
              trend={trends.shedding.trend}
              trendValue={trends.shedding.trendValue}
              icon={<TrendingDown className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Trends */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Trends</h3>
          </div>
          <div className="mb-4">
            <TrendPeriodSelector value={trendPeriod} onChange={setTrendPeriod} />
          </div>
          <div className="space-y-4">
            <WeeklyChart data={scalpMetricsData} type="line" title="Scalp Metrics" />
            <WeeklyChart
              data={sheddingData}
              type="bar"
              title="Hair Shedding"
              dataKeys={[{ key: "shedding", color: "var(--chart-5)", name: "Hairs" }]}
            />
            <WeeklyChart
              data={washFrequencyData}
              type="bar"
              title="Wash Frequency"
              dataKeys={[{ key: "washed", color: "var(--chart-2)", name: "Washed" }]}
            />
          </div>
        </div>
      </div>

      {/* Scalp Log Dialog */}
      <Dialog open={scalpDialogOpen} onOpenChange={setScalpDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Log Scalp Condition</DialogTitle>
          </DialogHeader>
          <ScalpLogForm
            onSave={(data: ScalpLogData) => {
              saveScalpLog(today, {
                itchLevel: data.itchLevel,
                flakesSeverity: data.flakesSeverity,
                oilinessLevel: data.oilinessLevel,
                hairShedding: data.hairShedding,
                notes: data.notes || null,
              });
              setScalpDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={todayScalpLog ? {
              itchLevel: todayScalpLog.itchLevel,
              flakesSeverity: todayScalpLog.flakesSeverity,
              oilinessLevel: todayScalpLog.oilinessLevel,
              hairShedding: todayScalpLog.hairShedding,
              notes: todayScalpLog.notes || "",
            } : undefined}
          />
        </DialogContent>
      </Dialog>

      {/* Wash Log Dialog */}
      <Dialog open={washDialogOpen} onOpenChange={setWashDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Log Hair Washing</DialogTitle>
          </DialogHeader>
          <EnhancedWashLogForm
            onSave={(data: EnhancedWashLogData) => {
              saveWashLog(today, {
                washType: data.washType,
                usedConditioner: data.usedConditioner ? 1 : 0,
              });
              setWashDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={todayWashLog ? {
              washType: todayWashLog.washType as any,
              usedConditioner: todayWashLog.usedConditioner === 1,
            } : undefined}
          />
        </DialogContent>
      </Dialog>

      {/* Oiling Log Dialog */}
      <Dialog open={oilingDialogOpen} onOpenChange={setOilingDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Log Scalp Oiling</DialogTitle>
          </DialogHeader>
          <OilingLogForm
            onSave={(data: OilingLogData) => {
              saveOilingLog(today, {
                oilingLevel: data.oilingLevel,
                oilUsed: data.oilUsed,
              });
              setOilingDialogOpen(false);
              setDataVersion(v => v + 1);
            }}
            initialData={todayOilingLog ? {
              oilingLevel: todayOilingLog.oilingLevel,
              oilUsed: todayOilingLog.oilUsed,
            } : undefined}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
