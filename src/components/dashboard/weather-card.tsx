import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Thermometer, Sun } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-accent" />
          <span>Weather Forecast</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-around items-center text-center">
          <div className="flex flex-col items-center gap-1">
            <p className="text-4xl font-bold">24°</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Thermometer className="w-4 h-4" />
              Temp
            </p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-4xl font-bold">65%</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Droplets className="w-4 h-4" />
              Humidity
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-4">Sunny with a light breeze.</p>
      </CardContent>
    </Card>
  );
}
