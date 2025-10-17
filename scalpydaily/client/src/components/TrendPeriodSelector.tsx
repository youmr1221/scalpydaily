import { Button } from "@/components/ui/button";

export type TrendPeriod = "week" | "month" | "6months";

interface TrendPeriodSelectorProps {
  value: TrendPeriod;
  onChange: (period: TrendPeriod) => void;
}

export default function TrendPeriodSelector({ value, onChange }: TrendPeriodSelectorProps) {
  const periods: { value: TrendPeriod; label: string }[] = [
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
    { value: "6months", label: "6 Months" },
  ];

  return (
    <div className="flex gap-2" data-testid="trend-period-selector">
      {periods.map((period) => (
        <Button
          key={period.value}
          variant={value === period.value ? "default" : "outline"}
          size="sm"
          data-testid={`button-period-${period.value}`}
          onClick={() => onChange(period.value)}
          className="flex-1"
        >
          {period.label}
        </Button>
      ))}
    </div>
  );
}
