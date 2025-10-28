import { Leaf } from 'lucide-react';
import { Notifications } from '@/components/dashboard/notifications';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Leaf className="text-primary h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold font-headline text-foreground tracking-tight">
          AquaWise
        </h1>
      </div>
      <Notifications />
    </header>
  );
}
