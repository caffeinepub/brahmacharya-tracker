import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RotateCcw, Loader2, Sparkles } from 'lucide-react';
import { useProgress, useMotivationForRelapse } from '../hooks/useQueries';
import { toast } from 'sonner';

type Step = 'reason' | 'motivation';

export function ResetStreakDialog() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('reason');
  const [reason, setReason] = useState('');

  const { resetStreak, isResetting } = useProgress();
  const { getMotivation, motivation, isLoading: isLoadingMotivation, reset: resetMotivation } = useMotivationForRelapse();

  const handleOpen = () => {
    setStep('reason');
    setReason('');
    resetMotivation();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmitReason = async () => {
    if (!reason.trim()) return;
    try {
      await getMotivation(reason.trim());
      setStep('motivation');
    } catch {
      toast.error('Could not fetch motivation. Please try again.');
    }
  };

  const handleConfirmReset = () => {
    resetStreak(undefined, {
      onSuccess: () => {
        setOpen(false);
        toast.success('Streak reset', {
          description: 'Your journey begins anew. Stay strong!',
        });
      },
      onError: (error) => {
        toast.error('Failed to reset', {
          description: error instanceof Error ? error.message : 'Please try again',
        });
      },
    });
  };

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-destructive"
        onClick={handleOpen}
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Reset Progress
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          {step === 'reason' && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl">What caused this relapse?</DialogTitle>
                <DialogDescription>
                  Reflecting on the reason helps you grow stronger. Share what led to this moment — there is no judgment here.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 py-2">
                <Label htmlFor="relapse-reason" className="text-sm font-medium">
                  Your reason
                </Label>
                <Textarea
                  id="relapse-reason"
                  placeholder="e.g. I was feeling stressed and overwhelmed..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitReason}
                  disabled={!reason.trim() || isLoadingMotivation}
                  className="gap-2"
                >
                  {isLoadingMotivation ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Getting guidance...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Get Guidance
                    </>
                  )}
                </Button>
              </DialogFooter>
            </>
          )}

          {step === 'motivation' && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-saffron-500" />
                  Words of Encouragement
                </DialogTitle>
                <DialogDescription>
                  Read this message before you reset. You are not alone on this path.
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-lg border border-saffron-200 bg-saffron-50 p-4 dark:border-saffron-800 dark:bg-saffron-950/20">
                <p className="text-sm leading-relaxed text-foreground">
                  {motivation}
                </p>
                <p className="mt-3 text-center text-lg">🙏</p>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                You can still cancel and continue your current streak.
              </p>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="outline" onClick={handleClose}>
                  Keep My Streak
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleConfirmReset}
                  disabled={isResetting}
                  className="gap-2"
                >
                  {isResetting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Resetting...
                    </>
                  ) : (
                    'Reset & Start Over'
                  )}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
