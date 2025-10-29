'use client'
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Droplet } from 'lucide-react';

export function ManualControlCard() {
  const [isWatering, setIsWatering] = useState(false);
  const [systemEnabled, setSystemEnabled] = useState(true);

  const handleWaterNow = () => {
    if (!systemEnabled) return;
    setIsWatering(true);
    setTimeout(() => setIsWatering(false), 5000); // Simulate watering for 5s
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manual Control</CardTitle>
        <CardDescription>Override schedules and water now.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 pt-2">
        <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
          <Label htmlFor="system-enabled" className="text-base font-medium">System Active</Label>
          <Switch 
            id="system-enabled" 
            checked={systemEnabled} 
            onCheckedChange={setSystemEnabled} 
            aria-label="Enable or disable watering system"
          />
        </div>
        <Button 
          onClick={handleWaterNow}
          disabled={!systemEnabled || isWatering}
          size="lg"
          variant="secondary"
          className="bg-primary/90 hover:bg-primary text-primary-foreground"
        >
          <Droplet className="mr-2 h-5 w-5" />
          {isWatering ? 'Watering...' : 'Water Now'}
        </Button>
      </CardContent>
    </Card>
  );
}
