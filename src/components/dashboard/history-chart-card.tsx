'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

const chartData = [
  { day: "Mon", moisture: 55 },
  { day: "Tue", moisture: 48 },
  { day: "Wed", moisture: 60 },
  { day: "Thu", moisture: 52 },
  { day: "Fri", moisture: 65 },
  { day: "Sat", moisture: 58 },
  { day: "Sun", moisture: 62 },
]

const chartConfig = {
  moisture: {
    label: "Moisture",
    color: "hsl(var(--chart-1))",
  },
}

export function HistoryChartCard() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>7-Day Moisture History</CardTitle>
        <CardDescription>Average soil moisture percentage over the last week.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <AreaChart
            data={chartData}
            margin={{
              top: 5,
              right: 20,
              left: -10,
              bottom: 0,
            }}
            accessibilityLayer
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis unit="%" domain={[0, 100]} tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <defs>
              <linearGradient id="fillMoisture" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-moisture)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-moisture)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area
              dataKey="moisture"
              type="natural"
              fill="url(#fillMoisture)"
              stroke="var(--color-moisture)"
              strokeWidth={2}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
