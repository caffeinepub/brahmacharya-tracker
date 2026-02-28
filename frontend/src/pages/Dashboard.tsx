import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ProgressStats } from '../components/ProgressStats';
import { MotivationalQuote } from '../components/MotivationalQuote';
import { MantraCard } from '../components/MantraCard';
import { StoryCard } from '../components/StoryCard';
import { AIGuruChat } from '../components/AIGuruChat';
import { CheckInButton } from '../components/CheckInButton';
import { ResetStreakDialog } from '../components/ResetStreakDialog';
import { UrgeDialog } from '../components/UrgeDialog';
import { useProgress } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { LogIn, Flame } from 'lucide-react';

export function Dashboard() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const { progress } = useProgress();
  const [urgeDialogOpen, setUrgeDialogOpen] = useState(false);

  if (!identity) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 px-4 text-center">
          <img 
            src="/assets/generated/lotus-icon.dim_128x128.png" 
            alt="Lotus" 
            className="h-24 w-24 opacity-80"
          />
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Begin Your Journey
            </h2>
            <p className="max-w-md text-muted-foreground">
              Connect to start tracking your progress on the path of self-discipline and spiritual growth.
            </p>
          </div>
          <Button 
            onClick={login} 
            disabled={loginStatus === 'logging-in'}
            size="lg"
            className="gap-2"
          >
            <LogIn className="h-5 w-5" />
            {loginStatus === 'logging-in' ? 'Connecting...' : 'Connect to Start'}
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        {/* Progress Tracking Section */}
        <section className="space-y-6">
          <MotivationalQuote />
          <ProgressStats progress={progress} />
          
          <div className="flex flex-col items-center space-y-4">
            <CheckInButton />

            {/* Action buttons row */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Feeling Urge Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setUrgeDialogOpen(true)}
                className="gap-2 border-lotus-300 text-lotus-600 hover:bg-lotus-50 hover:text-lotus-700 dark:border-lotus-700 dark:text-lotus-400 dark:hover:bg-lotus-950/30"
              >
                <Flame className="h-4 w-4" />
                Feeling Urge?
              </Button>

              <ResetStreakDialog />
            </div>
          </div>
        </section>
        
        <Separator className="my-8" />
        
        {/* Spiritual Content Section */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              Spiritual Guidance
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore sacred mantras, inspiring stories, and receive personalized guidance on your journey.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <MantraCard />
            <StoryCard />
          </div>
          
          <AIGuruChat />
        </section>
      </div>

      {/* Urge Dialog */}
      <UrgeDialog open={urgeDialogOpen} onOpenChange={setUrgeDialogOpen} />
    </Layout>
  );
}
