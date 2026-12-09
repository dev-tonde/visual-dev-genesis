import { lazy, Suspense, useEffect, useLayoutEffect, type ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SafeThemeProvider } from '@/components/SafeThemeProvider';
import { HelmetProvider } from 'react-helmet-async';
import { CommandPaletteProvider } from '@/components/CommandPalette';
import ErrorBoundary from '@/components/ErrorBoundary';
import { MotionConfig } from 'framer-motion';
import { focusPageDestination } from '@/hooks/useSectionNavigation';
import LoadingSpinner from '@/components/LoadingSpinner';
import Index from './pages/Index';

// Lazy load route components not needed on initial load
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Games = lazy(() => import('./pages/Games'));

const useDestinationEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const RouteDestination = ({ children }: { children: ReactNode }) => {
  const { pathname, hash } = useLocation();

  useDestinationEffect(() => {
    if (!hash) focusPageDestination();
  }, [pathname, hash]);

  return children;
};

const LazyRouteDestination = ({ children }: { children: ReactNode }) => (
  <Suspense
    fallback={
      <main>
        <LoadingSpinner className="min-h-[50vh]" />
      </main>
    }
  >
    <RouteDestination>{children}</RouteDestination>
  </Suspense>
);

const AppContent = () => (
  <Routes>
    <Route
      path="/"
      element={
        <RouteDestination>
          <Index />
        </RouteDestination>
      }
    />
    <Route
      path="/privacy"
      element={
        <LazyRouteDestination>
          <Privacy />
        </LazyRouteDestination>
      }
    />
    <Route
      path="/games"
      element={
        <LazyRouteDestination>
          <Games />
        </LazyRouteDestination>
      }
    />
    <Route
      path="*"
      element={
        <LazyRouteDestination>
          <NotFound />
        </LazyRouteDestination>
      }
    />
  </Routes>
);

const App = () => (
  <ErrorBoundary>
    <HelmetProvider>
      <SafeThemeProvider>
        <TooltipProvider delayDuration={0} skipDelayDuration={0}>
          <CommandPaletteProvider>
            <Toaster />
            <Sonner />
            <MotionConfig reducedMotion="user">
              <AppContent />
            </MotionConfig>
          </CommandPaletteProvider>
        </TooltipProvider>
      </SafeThemeProvider>
    </HelmetProvider>
  </ErrorBoundary>
);

export default App;
