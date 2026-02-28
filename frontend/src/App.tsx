import { Dashboard } from './pages/Dashboard';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Dashboard />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
