import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function MoistureCard() {
  const moistureLevel = 68;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Moisture</CardTitle>
        <CardDescription>Average across all zones</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 justify-center">
        <div className="flex items-baseline justify-center gap-2">
          <p className="text-6xl font-bold">{moistureLevel}</p>
          <p className="text-xl text-muted-foreground">%</p>
        </div>
        <Progress value={moistureLevel} aria-label={`${moistureLevel}% soil moisture`} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Dry</span>
          <span>Optimal</span>
          <span>Wet</span>
        </div>
      </CardContent>
    </Card>
  );
}
