import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number | string;
  max?: number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  icon?: React.ReactNode;
}

export default function MetricCard({
  label,
  value,
  max,
  unit = "",
  trend = "stable",
  trendValue,
  icon,
}: MetricCardProps) {
  const getTrendColor = () => {
    if (trend === "up") return "text-chart-3";
    if (trend === "down") return "text-chart-2";
    return "text-muted-foreground";
  };

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-3 h-3" />;
    if (trend === "down") return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  return (
    <Card data-testid={`card-metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {label}
            </p>
            <div className="flex items-baseline gap-1">
              <p className="text-3xl font-bold font-mono" data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}-value`}>
                {value}
              </p>
              {max && (
                <span className="text-sm text-muted-foreground">/ {max}</span>
              )}
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
            {trendValue && (
              <div className={`flex items-center gap-1 mt-1 ${getTrendColor()}`}>
                {getTrendIcon()}
                <span className="text-xs font-medium">{trendValue}</span>
              </div>
            )}
          </div>
          {icon && (
            <div className="text-primary opacity-20 mt-1">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
