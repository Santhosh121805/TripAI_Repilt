import { useState } from 'react';
import ModeFilter, { TravelMode } from '../ModeFilter';

export default function ModeFilterExample() {
  const [mode, setMode] = useState<TravelMode>('all');
  
  return (
    <div className="max-w-2xl">
      <ModeFilter selectedMode={mode} onModeChange={setMode} />
      <p className="p-4 text-sm text-muted-foreground">Selected: {mode}</p>
    </div>
  );
}
