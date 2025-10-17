import { useState } from 'react';
import TrendPeriodSelector, { TrendPeriod } from '../TrendPeriodSelector';

export default function TrendPeriodSelectorExample() {
  const [period, setPeriod] = useState<TrendPeriod>("week");

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      <TrendPeriodSelector value={period} onChange={setPeriod} />
      <p className="text-center text-muted-foreground">
        Selected: {period}
      </p>
    </div>
  );
}
