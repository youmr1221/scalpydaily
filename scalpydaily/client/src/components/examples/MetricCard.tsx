import MetricCard from '../MetricCard';
import { Sparkles, Scale, Droplet, TrendingDown } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4 max-w-md mx-auto">
      <MetricCard
        label="Itch Level"
        value={3}
        max={10}
        trend="down"
        trendValue="-2 from last week"
        icon={<Sparkles className="w-6 h-6" />}
      />
      <MetricCard
        label="Flakes"
        value={2}
        max={6}
        trend="stable"
        trendValue="Same as last week"
        icon={<Scale className="w-6 h-6" />}
      />
      <MetricCard
        label="Oiliness"
        value={3}
        max={5}
        trend="up"
        trendValue="+1 from last week"
        icon={<Droplet className="w-6 h-6" />}
      />
      <MetricCard
        label="Shedding"
        value={45}
        unit="hairs"
        trend="down"
        trendValue="-10 from last week"
        icon={<TrendingDown className="w-6 h-6" />}
      />
    </div>
  );
}
