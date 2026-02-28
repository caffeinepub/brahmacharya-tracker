import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Calendar } from 'lucide-react';
import type { Progress } from '../backend';

interface ProgressStatsProps {
  progress: Progress | null | undefined;
}

export function ProgressStats({ progress }: ProgressStatsProps) {
  const streakDays = progress ? Number(progress.streakDays) : 0;
  const totalDays = progress ? Number(progress.totalDays) : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="border-saffron/20 bg-gradient-to-br from-saffron/5 to-transparent">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Streak
          </CardTitle>
          <Flame className="h-5 w-5 text-saffron" />
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-display text-saffron">
            {streakDays}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {streakDays === 1 ? 'day' : 'days'} of discipline
          </p>
        </CardContent>
      </Card>

      <Card className="border-lotus/20 bg-gradient-to-br from-lotus/5 to-transparent">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Days
          </CardTitle>
          <Calendar className="h-5 w-5 text-lotus" />
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-display text-lotus">
            {totalDays}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {totalDays === 1 ? 'day' : 'days'} on the path
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
