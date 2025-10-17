import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";

interface EnhancedWashLogFormProps {
  onSave?: (data: EnhancedWashLogData) => void;
  initialData?: Partial<EnhancedWashLogData>;
}

export interface EnhancedWashLogData {
  washType: "none" | "water" | "normal" | "medicated";
  usedConditioner: boolean;
}

export default function EnhancedWashLogForm({ onSave, initialData }: EnhancedWashLogFormProps) {
  const [washType, setWashType] = useState<"none" | "water" | "normal" | "medicated">(
    initialData?.washType ?? "none"
  );
  const [usedConditioner, setUsedConditioner] = useState(initialData?.usedConditioner ?? false);

  const handleSave = () => {
    onSave?.({
      washType,
      usedConditioner,
    });
    console.log('Wash log saved:', { washType, usedConditioner });
  };

  return (
    <Card data-testid="card-enhanced-wash-log">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Log Hair Washing</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Wash Type */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-primary" />
            Wash Type
          </Label>
          <RadioGroup
            data-testid="radio-wash-type"
            value={washType}
            onValueChange={(value) => setWashType(value as any)}
          >
            <div className="flex items-center space-x-2 p-3 rounded-lg hover-elevate active-elevate-2 border">
              <RadioGroupItem value="none" id="none" data-testid="radio-none" />
              <Label htmlFor="none" className="flex-1 cursor-pointer">
                Did not wash
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover-elevate active-elevate-2 border">
              <RadioGroupItem value="water" id="water" data-testid="radio-water" />
              <Label htmlFor="water" className="flex-1 cursor-pointer">
                Water only
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover-elevate active-elevate-2 border">
              <RadioGroupItem value="normal" id="normal" data-testid="radio-normal" />
              <Label htmlFor="normal" className="flex-1 cursor-pointer">
                Normal shampoo
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover-elevate active-elevate-2 border">
              <RadioGroupItem value="medicated" id="medicated" data-testid="radio-medicated" />
              <Label htmlFor="medicated" className="flex-1 cursor-pointer">
                Medicated shampoo
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Conditioner Toggle - Only show if washed */}
        {(washType === "normal" || washType === "medicated") && (
          <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
            <Label htmlFor="conditioner-toggle" className="cursor-pointer">
              <p className="font-medium">Used Conditioner</p>
              <p className="text-sm text-muted-foreground">
                {usedConditioner ? "Yes" : "No"}
              </p>
            </Label>
            <Switch
              id="conditioner-toggle"
              data-testid="switch-conditioner"
              checked={usedConditioner}
              onCheckedChange={setUsedConditioner}
            />
          </div>
        )}

        <Button
          data-testid="button-save-enhanced-wash-log"
          onClick={handleSave}
          className="w-full"
          size="lg"
        >
          Save Wash Log
        </Button>
      </CardContent>
    </Card>
  );
}
