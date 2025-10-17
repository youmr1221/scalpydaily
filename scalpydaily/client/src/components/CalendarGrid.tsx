import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, addMonths, subMonths, isSameMonth } from "date-fns";

interface DayLog {
  date: Date;
  hasScalpLog: boolean;
  hasWashLog: boolean;
  hasOilingLog?: boolean;
}

interface CalendarGridProps {
  logs?: DayLog[];
  onDateSelect?: (date: Date) => void;
  selectedDate?: Date;
}

export default function CalendarGrid({ logs = [], onDateSelect, selectedDate }: CalendarGridProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const firstDayOfWeek = monthStart.getDay();
  const emptyDays = Array(firstDayOfWeek).fill(null);

  const hasLog = (date: Date, type: 'scalp' | 'wash' | 'oiling') => {
    const log = logs.find((l) => isSameDay(l.date, date));
    if (type === 'scalp') return log?.hasScalpLog;
    if (type === 'wash') return log?.hasWashLog;
    return log?.hasOilingLog;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  return (
    <Card data-testid="card-calendar">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{format(currentMonth, "MMMM yyyy")}</CardTitle>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              data-testid="button-prev-month"
              onClick={handlePrevMonth}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              data-testid="button-next-month"
              onClick={handleNextMonth}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
            <div key={i} className="text-center text-xs font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {emptyDays.map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {daysInMonth.map((date) => {
            const isSelected = selectedDate && isSameDay(date, selectedDate);
            const isCurrent = isToday(date);
            const hasScalp = hasLog(date, 'scalp');
            const hasWash = hasLog(date, 'wash');
            const hasOiling = hasLog(date, 'oiling');

            return (
              <button
                key={date.toISOString()}
                data-testid={`button-date-${format(date, 'yyyy-MM-dd')}`}
                onClick={() => onDateSelect?.(date)}
                className={`
                  aspect-square p-1 rounded-md text-sm font-medium transition-colors
                  hover-elevate active-elevate-2
                  ${isCurrent ? "ring-2 ring-primary" : ""}
                  ${isSelected ? "bg-primary text-primary-foreground" : ""}
                  ${!isSelected && !isCurrent ? "hover:bg-accent" : ""}
                `}
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-0.5">
                  <span>{format(date, "d")}</span>
                  <div className="flex gap-0.5">
                    {hasScalp && (
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-1" data-testid="indicator-scalp" />
                    )}
                    {hasWash && (
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-2" data-testid="indicator-wash" />
                    )}
                    {hasOiling && (
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-3" data-testid="indicator-oiling" />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground flex-wrap">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-chart-1" />
            <span>Scalp logged</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-chart-2" />
            <span>Hair washed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-chart-3" />
            <span>Oiling logged</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
