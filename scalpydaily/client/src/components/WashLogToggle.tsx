import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";

interface WashLogToggleProps {
  onSave?: (washed: boolean) => void;
  initialValue?: boolean;
}

export default function WashLogToggle({ onSave, initialValue = false }: WashLogToggleProps) {
  const [washed, setWashed] = useState(initialValue);

  const handleSave = () => {
    onSave?.(washed);
    console.log('Hair wash log saved:', washed);
  };

  return (
    <Card data-testid="card-wash-log">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Log Hair Washing</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
          <Label htmlFor="wash-toggle" className="flex items-center gap-3 cursor-pointer">
            <Droplets className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium">Shampooed / Showered Today</p>
              <p className="text-sm text-muted-foreground">
                {washed ? "Yes, I washed my hair" : "No washing today"}
              </p>
            </div>
          </Label>
          <Switch
            id="wash-toggle"
            data-testid="switch-wash"
            checked={washed}
            onCheckedChange={setWashed}
          />
        </div>

        <Button
          data-testid="button-save-wash-log"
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
