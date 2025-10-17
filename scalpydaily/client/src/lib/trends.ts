import { getScalpLogs, getWashLogs, formatDateKey } from "./storage";
import { subDays, eachDayOfInterval, format } from "date-fns";

export type TrendPeriod = "week" | "month" | "6months";

export function getTrendData(period: TrendPeriod) {
  const today = new Date();
  let startDate: Date;

  switch (period) {
    case "week":
      startDate = subDays(today, 6);
      break;
    case "month":
      startDate = subDays(today, 29);
      break;
    case "6months":
      startDate = subDays(today, 179);
      break;
  }

  const days = eachDayOfInterval({ start: startDate, end: today });
  const scalpLogs = getScalpLogs();
  const washLogs = getWashLogs();

  // For week and month, show individual days
  // For 6 months, show weekly averages
  if (period === "6months") {
    return getWeeklyAverages(days, scalpLogs, washLogs);
  }

  const dateFormat = period === "week" ? "EEE" : "MMM d";

  return days.map((day) => {
    const dateKey = formatDateKey(day);
    const scalpLog = scalpLogs[dateKey];
    const washLog = washLogs[dateKey];

    return {
      day: format(day, dateFormat),
      itch: scalpLog?.itchLevel ?? null,
      flakes: scalpLog?.flakesSeverity ?? null,
      oiliness: scalpLog?.oilinessLevel ?? null,
      shedding: scalpLog?.hairShedding ?? null,
      washed: washLog && washLog.washType !== "none" ? 1 : 0,
    };
  });
}

function getWeeklyAverages(days: Date[], scalpLogs: any, washLogs: any) {
  const weeks: any[] = [];
  let currentWeek: any[] = [];
  let weekStart = days[0];

  days.forEach((day, index) => {
    const dateKey = formatDateKey(day);
    const scalpLog = scalpLogs[dateKey];
    const washLog = washLogs[dateKey];

    currentWeek.push({
      itch: scalpLog?.itchLevel ?? null,
      flakes: scalpLog?.flakesSeverity ?? null,
      oiliness: scalpLog?.oilinessLevel ?? null,
      shedding: scalpLog?.hairShedding ?? null,
      washed: washLog && washLog.washType !== "none" ? 1 : 0,
    });

    // Every 7 days or last day
    if (currentWeek.length === 7 || index === days.length - 1) {
      const validItch = currentWeek.filter(d => d.itch !== null).map(d => d.itch);
      const validFlakes = currentWeek.filter(d => d.flakes !== null).map(d => d.flakes);
      const validOiliness = currentWeek.filter(d => d.oiliness !== null).map(d => d.oiliness);
      const validShedding = currentWeek.filter(d => d.shedding !== null).map(d => d.shedding);
      const totalWashed = currentWeek.reduce((sum, d) => sum + d.washed, 0);

      weeks.push({
        day: format(weekStart, "MMM d"),
        itch: validItch.length > 0 ? Math.round(validItch.reduce((a, b) => a + b, 0) / validItch.length) : null,
        flakes: validFlakes.length > 0 ? Math.round(validFlakes.reduce((a, b) => a + b, 0) / validFlakes.length) : null,
        oiliness: validOiliness.length > 0 ? Math.round(validOiliness.reduce((a, b) => a + b, 0) / validOiliness.length) : null,
        shedding: validShedding.length > 0 ? Math.round(validShedding.reduce((a, b) => a + b, 0) / validShedding.length) : null,
        washed: totalWashed,
      });

      currentWeek = [];
      weekStart = days[Math.min(index + 1, days.length - 1)];
    }
  });

  return weeks;
}

export function calculateTrends(period: TrendPeriod) {
  const today = new Date();
  const scalpLogs = getScalpLogs();
  
  // Calculate period length
  let periodDays: number;
  switch (period) {
    case "week":
      periodDays = 7;
      break;
    case "month":
      periodDays = 30;
      break;
    case "6months":
      periodDays = 180;
      break;
  }
  
  // Get current period data
  const currentPeriodStart = subDays(today, periodDays - 1);
  const currentPeriodDays = eachDayOfInterval({ start: currentPeriodStart, end: today });
  
  // Get previous period data
  const prevPeriodEnd = subDays(currentPeriodStart, 1);
  const prevPeriodStart = subDays(prevPeriodEnd, periodDays - 1);
  const prevPeriodDays = eachDayOfInterval({ start: prevPeriodStart, end: prevPeriodEnd });

  const getAverage = (days: Date[], field: keyof typeof scalpLogs[string]) => {
    const values = days
      .map(d => scalpLogs[formatDateKey(d)]?.[field])
      .filter(v => v !== undefined && v !== null) as number[];
    return values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
  };

  const currentAvg = {
    itch: getAverage(currentPeriodDays, 'itchLevel'),
    flakes: getAverage(currentPeriodDays, 'flakesSeverity'),
    oiliness: getAverage(currentPeriodDays, 'oilinessLevel'),
    shedding: getAverage(currentPeriodDays, 'hairShedding'),
  };

  const prevAvg = {
    itch: getAverage(prevPeriodDays, 'itchLevel'),
    flakes: getAverage(prevPeriodDays, 'flakesSeverity'),
    oiliness: getAverage(prevPeriodDays, 'oilinessLevel'),
    shedding: getAverage(prevPeriodDays, 'hairShedding'),
  };

  const getTrend = (current: number, prev: number): "up" | "down" | "stable" => {
    if (current > prev) return "up";
    if (current < prev) return "down";
    return "stable";
  };

  const getPeriodLabel = (period: TrendPeriod): string => {
    switch (period) {
      case "week":
        return "last week";
      case "month":
        return "last month";
      case "6months":
        return "last 6 months";
    }
  };

  const getTrendValue = (current: number, prev: number): string => {
    const diff = Math.abs(current - prev);
    if (diff < 0.5) return `Same as ${getPeriodLabel(period)}`;
    const rounded = Math.round(diff);
    if (current > prev) return `+${rounded} vs ${getPeriodLabel(period)}`;
    return `-${rounded} vs ${getPeriodLabel(period)}`;
  };

  return {
    itch: {
      trend: getTrend(currentAvg.itch, prevAvg.itch),
      trendValue: getTrendValue(currentAvg.itch, prevAvg.itch),
    },
    flakes: {
      trend: getTrend(currentAvg.flakes, prevAvg.flakes),
      trendValue: getTrendValue(currentAvg.flakes, prevAvg.flakes),
    },
    oiliness: {
      trend: getTrend(currentAvg.oiliness, prevAvg.oiliness),
      trendValue: getTrendValue(currentAvg.oiliness, prevAvg.oiliness),
    },
    shedding: {
      trend: getTrend(currentAvg.shedding, prevAvg.shedding),
      trendValue: getTrendValue(currentAvg.shedding, prevAvg.shedding),
    },
  };
}
