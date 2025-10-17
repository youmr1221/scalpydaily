import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles, Scale, Droplet, TrendingDown } from "lucide-react";

interface ScalpLogFormProps {
  onSave?: (data: ScalpLogData) => void;
  initialData?: Partial<ScalpLogData>;
}

export interface ScalpLogData {
  itchLevel: number;
  flakesSeverity: number;
  oilinessLevel: number;
  hairShedding: number;
  notes: string;
}

export default function ScalpLogForm({ onSave, initialData }: ScalpLogFormProps) {
  const [itchLevel, setItchLevel] = useState(initialData?.itchLevel ?? 0);
  const [flakesSeverity, setFlakesSeverity] = useState(initialData?.flakesSeverity ?? 0);
  const [oilinessLevel, setOilinessLevel] = useState(initialData?.oilinessLevel ?? 3);
  const [hairShedding, setHairShedding] = useState(initialData?.hairShedding ?? 0);
  const [notes, setNotes] = useState(initialData?.notes ?? "");

  const handleSave = () => {
    onSave?.({
      itchLevel,
      flakesSeverity,
      oilinessLevel,
      hairShedding,
      notes,
    });
    console.log('Scalp log saved:', { itchLevel, flakesSeverity, oilinessLevel, hairShedding, notes });
  };

  const getOilinessLabel = (value: number) => {
    if (value === 1) return "Very Dry";
    if (value === 2) return "Dry";
    if (value === 3) return "Balanced";
    if (value === 4) return "Oily";
    if (value === 5) return "Very Oily";
    return "";
  };

  return (
    <Card data-testid="card-scalp-log-form">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Log Scalp Condition</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Itch Level */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Itch Level
            </Label>
            <span className="text-2xl font-bold font-mono" data-testid="text-itch-value">
              {itchLevel}
            </span>
          </div>
          <Slider
            data-testid="slider-itch"
            value={[itchLevel]}
            onValueChange={(v) => setItchLevel(v[0])}
            max={10}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 - No itch</span>
            <span>10 - Severe</span>
          </div>
        </div>

        {/* Flakes Severity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" />
              Flakes Severity
            </Label>
            <span className="text-2xl font-bold font-mono" data-testid="text-flakes-value">
              {flakesSeverity}
            </span>
          </div>
          <Slider
            data-testid="slider-flakes"
            value={[flakesSeverity]}
            onValueChange={(v) => setFlakesSeverity(v[0])}
            max={6}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 - None</span>
            <span>6 - Severe</span>
          </div>
        </div>

        {/* Oiliness Level */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Droplet className="w-4 h-4 text-primary" />
              Oiliness Level
            </Label>
            <span className="text-2xl font-bold font-mono" data-testid="text-oiliness-value">
              {oilinessLevel}
            </span>
          </div>
          <Slider
            data-testid="slider-oiliness"
            value={[oilinessLevel]}
            onValueChange={(v) => setOilinessLevel(v[0])}
            min={1}
            max={5}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Very Dry</span>
            <span className="font-medium">{getOilinessLabel(oilinessLevel)}</span>
            <span>Very Oily</span>
          </div>
        </div>

        {/* Hair Shedding */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-primary" />
            Hair Shedding Count
          </Label>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              data-testid="button-decrease-shedding"
              onClick={() => setHairShedding(Math.max(0, hairShedding - 1))}
            >
              -
            </Button>
            <Input
              type="number"
              data-testid="input-shedding"
              value={hairShedding}
              onChange={(e) => setHairShedding(Math.max(0, parseInt(e.target.value) || 0))}
              className="text-center font-mono text-xl font-bold"
              min={0}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              data-testid="button-increase-shedding"
              onClick={() => setHairShedding(hairShedding + 1)}
            >
              +
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Number of hairs shed today</p>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label>Notes</Label>
          <Textarea
            data-testid="textarea-notes"
            placeholder="Gym, sweat, stress, diet changes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>

        <Button
          data-testid="button-save-scalp-log"
          onClick={handleSave}
          className="w-full"
          size="lg"
        >
          Save Scalp Log
        </Button>
      </CardContent>
    </Card>
  );
}
