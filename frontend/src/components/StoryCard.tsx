import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, BookOpen, Lightbulb, Play, Pause, Volume2 } from 'lucide-react';
import { useStories } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export function StoryCard() {
  const { randomStory, isLoading, refetchRandomStory } = useStories();
  const [isNarrating, setIsNarrating] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Cleanup on unmount or story change
  useEffect(() => {
    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
      }
    };
  }, [randomStory]);

  const handleNarration = () => {
    if (!randomStory) return;

    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      toast.error('Text-to-speech is not supported in your browser');
      return;
    }

    // If currently narrating, stop it
    if (isNarrating) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
      return;
    }

    // Create the narration text
    const narrationText = `${randomStory.title}. From ${randomStory.source}. ${randomStory.content}. Lesson: ${randomStory.lesson}`;

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(narrationText);
    utteranceRef.current = utterance;

    // Configure utterance
    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Event handlers
    utterance.onstart = () => {
      setIsNarrating(true);
    };

    utterance.onend = () => {
      setIsNarrating(false);
      utteranceRef.current = null;
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsNarrating(false);
      utteranceRef.current = null;
      toast.error('Failed to narrate the story');
    };

    // Start narration
    window.speechSynthesis.speak(utterance);
  };

  if (isLoading) {
    return (
      <Card className="border-sandalwood/30">
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-48 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-sandalwood/30 bg-gradient-to-br from-sandalwood/10 to-transparent relative overflow-hidden">
      {/* Lotus decoration */}
      <div 
        className="absolute -right-12 -bottom-12 h-40 w-40 opacity-[0.05] bg-contain bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/lotus-icon.dim_128x128.png)' }}
      />
      
      <CardHeader className="relative">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="text-xl font-display flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-sandalwood" />
            Inspiring Story
          </CardTitle>
          {randomStory && (
            <div className="flex gap-1 flex-wrap">
              {randomStory.themes.map((theme) => (
                <Badge 
                  key={theme} 
                  variant="secondary" 
                  className="text-xs bg-sandalwood/20 text-sandalwood border-sandalwood/30"
                >
                  {theme}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="relative space-y-4">
        {randomStory && (
          <>
            <div className="space-y-3">
              <div>
                <h3 className="font-display text-2xl font-semibold text-saffron mb-1">
                  {randomStory.title}
                </h3>
                <p className="text-xs text-muted-foreground italic">
                  From {randomStory.source}
                </p>
              </div>
              
              <p className="text-sm md:text-base text-foreground leading-relaxed">
                {randomStory.content}
              </p>
            </div>
            
            <Separator className="bg-border/50" />
            
            <div className="bg-accent/20 rounded-lg p-4 border border-accent/30">
              <div className="flex items-start gap-2">
                <Lightbulb className="h-5 w-5 text-saffron mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Lesson
                  </p>
                  <p className="text-sm font-medium text-foreground leading-relaxed">
                    {randomStory.lesson}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
        
        <div className="pt-2 flex justify-between items-center">
          <Button
            variant="outline"
            size="sm"
            onClick={handleNarration}
            className={`gap-2 ${
              isNarrating 
                ? 'text-saffron border-saffron/50 bg-saffron/10' 
                : 'text-sandalwood border-sandalwood/30 hover:text-saffron hover:border-saffron/50'
            }`}
            disabled={!randomStory}
          >
            {isNarrating ? (
              <>
                <Pause className="h-4 w-4" />
                Stop
                <Volume2 className="h-3 w-3 animate-pulse" />
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Listen
              </>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (isNarrating) {
                window.speechSynthesis.cancel();
                setIsNarrating(false);
              }
              refetchRandomStory();
            }}
            className="gap-2 text-sandalwood hover:text-saffron"
          >
            <RefreshCw className="h-4 w-4" />
            New Story
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
