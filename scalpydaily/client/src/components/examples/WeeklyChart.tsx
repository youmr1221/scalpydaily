import WeeklyChart from '../WeeklyChart';

export default function WeeklyChartExample() {
  const weekData = [
    { day: "Mon", itch: 4, flakes: 3, oiliness: 3 },
    { day: "Tue", itch: 3, flakes: 2, oiliness: 4 },
    { day: "Wed", itch: 5, flakes: 3, oiliness: 2 },
    { day: "Thu", itch: 3, flakes: 2, oiliness: 3 },
    { day: "Fri", itch: 2, flakes: 1, oiliness: 3 },
    { day: "Sat", itch: 3, flakes: 2, oiliness: 4 },
    { day: "Sun", itch: 3, flakes: 2, oiliness: 3 },
  ];

  const sheddingData = [
    { day: "Mon", shedding: 50 },
    { day: "Tue", shedding: 45 },
    { day: "Wed", shedding: 48 },
    { day: "Thu", shedding: 42 },
    { day: "Fri", shedding: 40 },
    { day: "Sat", shedding: 43 },
    { day: "Sun", shedding: 45 },
  ];

  return (
    <div className="space-y-4 p-4 max-w-2xl mx-auto">
      <WeeklyChart data={weekData} type="line" title="Weekly Scalp Metrics" />
      <WeeklyChart
        data={sheddingData}
        type="bar"
        title="Hair Shedding Trend"
        dataKeys={[{ key: "shedding", color: "var(--chart-5)", name: "Hairs" }]}
      />
    </div>
  );
}
