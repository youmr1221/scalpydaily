import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface OilingLogFormProps {
  onSave?: (data: OilingLogData) => void;
  initialData?: Partial<OilingLogData>;
}

export interface OilingLogData {
  oilingLevel: number;
  oilUsed: string;
}

export default function OilingLogForm({ onSave, initialData }: OilingLogFormProps) {
  const [oilingLevel, setOilingLevel] = useState(initialData?.oilingLevel ?? 3);
  const [oilUsed, setOilUsed] = useState(initialData?.oilUsed ?? "");

  const handleSave = () => {
    onSave?.({
      oilingLevel,
      oilUsed,
    });
    console.log('Oiling log saved:', { oilingLevel, oilUsed });
  };

  const getOilingLabel = (value: number) => {
    if (value === 1) return "Light";
    if (value === 2) return "Light-Moderate";
    if (value === 3) return "Moderate";
    if (value === 4) return "Moderate-Heavy";
    if (value === 5) return "Heavy";
    return "";
  };

  return (
    <Card data-testid="card-oiling-log-form">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Log Scalp Oiling</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Oiling Level */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Oiling Level
            </Label>
            <span className="text-2xl font-bold font-mono" data-testid="text-oiling-value">
              {oilingLevel}
            </span>
          </div>
          <Slider
            data-testid="slider-oiling"
            value={[oilingLevel]}
            onValueChange={(v) => setOilingLevel(v[0])}
            min={1}
            max={5}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Light</span>
            <span className="font-medium">{getOilingLabel(oilingLevel)}</span>
            <span>Heavy</span>
          </div>
        </div>

        {/* Oil Used */}
        <div className="space-y-2">
          <Label>Oil Used</Label>
          <Input
            data-testid="input-oil-used"
            placeholder="e.g., Coconut oil, Argan oil, Hair oil blend..."
            value={oilUsed}
            onChange={(e) => setOilUsed(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">Enter the type of oil applied</p>
        </div>

        <Button
          data-testid="button-save-oiling-log"
          onClick={handleSave}
          className="w-full"
          size="lg"
        >
          Save Oiling Log
        </Button>
      </CardContent>
    </Card>
  );
}
