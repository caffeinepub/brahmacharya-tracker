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
import { Flame, Loader2, ShieldCheck } from 'lucide-react';
import { useUrgeCopingStrategy } from '../hooks/useQueries';
import { toast } from 'sonner';

type Step = 'trigger' | 'strategy';

interface UrgeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UrgeDialog({ open, onOpenChange }: UrgeDialogProps) {
  const [step, setStep] = useState<Step>('trigger');
  const [trigger, setTrigger] = useState('');

  const { getStrategy, strategy, isLoading, reset: resetStrategy } = useUrgeCopingStrategy();

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset state when closing
      setTimeout(() => {
        setStep('trigger');
        setTrigger('');
        resetStrategy();
      }, 200);
    }
    onOpenChange(newOpen);
  };

  const handleSubmitTrigger = async () => {
    if (!trigger.trim()) return;
    try {
      await getStrategy(trigger.trim());
      setStep('strategy');
    } catch {
      toast.error('Could not fetch coping strategy. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {step === 'trigger' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl flex items-center gap-2">
                <Flame className="h-5 w-5 text-lotus-500" />
                What's triggering this urge?
              </DialogTitle>
              <DialogDescription>
                Identifying your trigger is the first step to overcoming it. Describe what you're feeling or experiencing right now.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2">
              <Label htmlFor="urge-trigger" className="text-sm font-medium">
                Describe your trigger
              </Label>
              <Textarea
                id="urge-trigger"
                placeholder="e.g. I'm feeling lonely and bored at home..."
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmitTrigger}
                disabled={!trigger.trim() || isLoading}
                className="gap-2 bg-lotus-500 hover:bg-lotus-600 text-white"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Finding strategy...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    Get Coping Strategy
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 'strategy' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-sandalwood-500" />
                Your Coping Strategy
              </DialogTitle>
              <DialogDescription>
                Here is guidance to help you through this moment. You have the strength to overcome this.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="rounded-lg border border-lotus-200 bg-lotus-50 p-4 dark:border-lotus-800 dark:bg-lotus-950/20">
                <p className="text-sm leading-relaxed text-foreground">
                  {strategy}
                </p>
                <p className="mt-3 text-center text-lg">🌸</p>
              </div>

              <div className="rounded-md bg-muted/50 px-4 py-3">
                <p className="text-xs text-muted-foreground text-center italic">
                  "You are stronger than your urges. Every moment of resistance builds your character."
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                className="w-full gap-2"
                onClick={() => handleOpenChange(false)}
              >
                I've Got This 💪
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
