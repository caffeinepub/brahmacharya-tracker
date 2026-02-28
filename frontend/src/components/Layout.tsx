import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { identity, clear } = useInternetIdentity();

  return (
    <div className="relative min-h-screen bg-background">
      {/* Background decoration */}
      <div 
        className="fixed inset-0 opacity-[0.03] bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: 'url(/assets/generated/meditation-bg.dim_1200x800.png)' }}
      />
      
      {/* Header */}
      <header className="relative border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/lotus-icon.dim_128x128.png" 
              alt="Lotus" 
              className="h-10 w-10"
            />
            <h1 className="font-display text-2xl font-bold text-saffron">
              Brahmacharya Tracker
            </h1>
          </div>
          
          {identity && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clear}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Disconnect
            </Button>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="relative">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative mt-16 border-t border-border/40 bg-background/80 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Built with love using{' '}
            <a 
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-saffron transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">
            © {new Date().getFullYear()} · May your journey bring peace and strength
          </p>
        </div>
      </footer>
    </div>
  );
}
