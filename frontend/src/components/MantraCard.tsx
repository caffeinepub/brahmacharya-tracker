import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Sparkles } from 'lucide-react';
import { useMantras } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export function MantraCard() {
  const { randomMantra, isLoading, refetchRandomMantra } = useMantras();

  if (isLoading) {
    return (
      <Card className="border-lotus/30">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-32 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-lotus/30 bg-gradient-to-br from-lotus/10 to-transparent relative overflow-hidden">
      {/* Om symbol decoration */}
      <div 
        className="absolute -right-8 -top-8 h-32 w-32 opacity-[0.06] bg-contain bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/om-symbol.dim_256x256.png)' }}
      />
      
      <CardHeader className="relative">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-display flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-lotus" />
            Sacred Mantra
          </CardTitle>
          <Badge variant="outline" className="border-lotus/50 text-lotus">
            {randomMantra?.category || 'spiritual'}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="relative space-y-4">
        {randomMantra && (
          <>
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-saffron">
                {randomMantra.name}
              </h3>
              <p className="font-display text-2xl text-foreground leading-relaxed">
                {randomMantra.sanskrit}
              </p>
              {randomMantra.transliteration && (
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  {randomMantra.transliteration}
                </p>
              )}
            </div>
            
            <div className="space-y-2 pt-2 border-t border-border/50">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Meaning
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {randomMantra.meaning}
                </p>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Benefits
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {randomMantra.benefits}
                </p>
              </div>
            </div>
          </>
        )}
        
        <div className="pt-2 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetchRandomMantra()}
            className="gap-2 text-lotus hover:text-saffron"
          >
            <RefreshCw className="h-4 w-4" />
            New Mantra
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
