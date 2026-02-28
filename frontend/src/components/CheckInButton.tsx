import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

export function CheckInButton() {
  const { incrementStreak, isIncrementing } = useProgress();

  const handleCheckIn = () => {
    incrementStreak(undefined, {
      onSuccess: () => {
        toast.success('Day completed!', {
          description: 'Your progress has been recorded. Keep going!',
        });
      },
      onError: (error) => {
        toast.error('Failed to check in', {
          description: error instanceof Error ? error.message : 'Please try again',
        });
      },
    });
  };

  return (
    <Button
      size="lg"
      onClick={handleCheckIn}
      disabled={isIncrementing}
      className="h-14 px-8 text-lg font-semibold bg-saffron hover:bg-saffron/90 text-white shadow-lg hover:shadow-xl transition-all"
    >
      {isIncrementing ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Recording...
        </>
      ) : (
        <>
          <CheckCircle2 className="mr-2 h-5 w-5" />
          Check In Today
        </>
      )}
    </Button>
  );
}
