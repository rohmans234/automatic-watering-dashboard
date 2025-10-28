import { Header } from '@/components/layout/header';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { MoistureCard } from '@/components/dashboard/moisture-card';
import { ManualControlCard } from '@/components/dashboard/manual-control-card';
import { RecommendationCard } from '@/components/dashboard/recommendation-card';
import { ScheduleCard } from '@/components/dashboard/schedule-card';
import { HistoryChartCard } from '@/components/dashboard/history-chart-card';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="p-4 md:p-8">
        <div className="grid gap-6 auto-rows-fr md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <RecommendationCard />
          <WeatherCard />
          <MoistureCard />
          <ManualControlCard />
          <ScheduleCard />
          <HistoryChartCard />
        </div>
      </main>
    </div>
  );
}
