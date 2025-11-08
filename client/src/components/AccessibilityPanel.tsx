import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Vibrate, Volume2, Eye } from "lucide-react";
import { useState } from "react";

export default function AccessibilityPanel() {
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [screenReaderMode, setScreenReaderMode] = useState(false);
  const [vibrationIntensity, setVibrationIntensity] = useState([75]);
  const [voiceSpeed, setVoiceSpeed] = useState([100]);

  const testVibration = () => {
    if ('vibrate' in navigator && hapticEnabled) {
      navigator.vibrate(200);
      console.log('Vibration triggered');
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Eye className="h-5 w-5" />
        Accessibility Settings
      </h3>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="haptic-feedback" className="text-base">
              Haptic Feedback
            </Label>
            <p className="text-sm text-muted-foreground">
              Vibrate when results are found
            </p>
          </div>
          <Switch
            id="haptic-feedback"
            checked={hapticEnabled}
            onCheckedChange={setHapticEnabled}
            data-testid="switch-haptic"
          />
        </div>

        {hapticEnabled && (
          <div className="space-y-2 pl-4 border-l-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Vibration Intensity</Label>
              <span className="text-sm text-muted-foreground">{vibrationIntensity[0]}%</span>
            </div>
            <Slider
              value={vibrationIntensity}
              onValueChange={setVibrationIntensity}
              max={100}
              step={25}
              data-testid="slider-vibration"
            />
            <Button 
              size="sm" 
              variant="outline" 
              className="w-full gap-2"
              onClick={testVibration}
              data-testid="button-test-vibration"
            >
              <Vibrate className="h-4 w-4" />
              Test Vibration
            </Button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="screen-reader" className="text-base">
              Screen Reader Mode
            </Label>
            <p className="text-sm text-muted-foreground">
              Enhanced announcements
            </p>
          </div>
          <Switch
            id="screen-reader"
            checked={screenReaderMode}
            onCheckedChange={setScreenReaderMode}
            data-testid="switch-screen-reader"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm flex items-center gap-2">
              <Volume2 className="h-4 w-4" />
              Voice Speed
            </Label>
            <span className="text-sm text-muted-foreground">{voiceSpeed[0]}%</span>
          </div>
          <Slider
            value={voiceSpeed}
            onValueChange={setVoiceSpeed}
            min={50}
            max={150}
            step={25}
            data-testid="slider-voice-speed"
          />
        </div>
      </div>
    </Card>
  );
}
