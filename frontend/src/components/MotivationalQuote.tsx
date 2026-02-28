import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { useQuotes } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export function MotivationalQuote() {
  const { randomQuote, isLoading, refetchRandomQuote } = useQuotes();

  if (isLoading) {
    return (
      <Card className="border-sandalwood/30">
        <CardContent className="pt-6">
          <Skeleton className="h-20 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-sandalwood/30 bg-gradient-to-br from-sandalwood/10 to-transparent relative overflow-hidden">
      {/* Om symbol decoration */}
      <div 
        className="absolute -right-8 -top-8 h-32 w-32 opacity-[0.06] bg-contain bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/om-symbol.dim_256x256.png)' }}
      />
      
      <CardContent className="relative pt-8 pb-6 px-6">
        <div className="space-y-4">
          <blockquote className="text-lg md:text-xl font-medium text-foreground leading-relaxed italic">
            "{randomQuote?.quoteText || 'Loading wisdom...'}"
          </blockquote>
          
          {randomQuote?.author && (
            <p className="text-sm text-muted-foreground font-semibold">
              — {randomQuote.author}
            </p>
          )}
        </div>
        
        <div className="mt-6 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetchRandomQuote()}
            className="gap-2 text-sandalwood hover:text-saffron"
          >
            <RefreshCw className="h-4 w-4" />
            New Quote
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
