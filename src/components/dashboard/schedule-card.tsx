import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

const schedules = [
  { id: 1, name: 'Morning Roses', time: '06:00 AM', duration: '15 min', days: ['Mon', 'Wed', 'Fri'], enabled: true },
  { id: 2, name: 'Veggie Patch', time: '07:00 PM', duration: '20 min', days: ['Daily'], enabled: true },
  { id: 3, name: 'Weekend Lawn', time: '08:00 AM', duration: '30 min', days: ['Sat', 'Sun'], enabled: false },
];

export function ScheduleCard() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Watering Schedule</CardTitle>
            <CardDescription>Manage your automated watering routines.</CardDescription>
        </div>
        <Button size="sm" variant="outline">
            <PlusCircle className="mr-2 h-4 w-4"/>
            New Schedule
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Schedule</TableHead>
              <TableHead className="hidden sm:table-cell">Time</TableHead>
              <TableHead className="hidden md:table-cell">Days</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedules.map((schedule) => (
              <TableRow key={schedule.id}>
                <TableCell className="font-medium">{schedule.name}</TableCell>
                <TableCell className="hidden sm:table-cell">{schedule.time}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="flex gap-1 flex-wrap">
                    {schedule.days.map(day => <Badge key={day} variant="secondary">{day}</Badge>)}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Switch defaultChecked={schedule.enabled} aria-label={`Toggle ${schedule.name} schedule`} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
