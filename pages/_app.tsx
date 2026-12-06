import '@/index.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700.css';
import type { AppProps } from 'next/app';
import { QueryClient, QueryClientProvider, HydrationBoundary } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Noto_Sans_Arabic, Anton } from 'next/font/google';
import { AuthProvider } from '@/hooks/useAuth';

const Toaster = dynamic(() => import('@/components/ui/toaster').then(m => m.Toaster));
const Sonner = dynamic(() => import('@/components/ui/sonner').then(m => m.Toaster));
const MetaTagInjector = dynamic(() => import('@/components/analytics/MetaTagInjector').then(m => m.MetaTagInjector));

const arabicFont = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
  // Only a few emirate names use it; do not preload 160 KB on every page
  preload: false,
  weight: ['400', '500', '600', '700'],
});

const displayFont = Anton({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: '400',
});

const AnalyticsProvider = dynamic(
  () => import('@/components/analytics/AnalyticsProvider').then(m => m.AnalyticsProvider)
);
const CriticalResourceLoader = dynamic(
  () => import('@/components/common/CriticalResourceLoader').then(m => m.CriticalResourceLoader),
  { ssr: false }
);
const PandaBot = dynamic(
  () => import('@/components/PandaBot').then(m => m.PandaBot),
  { ssr: false }
);
const DynamicFavicon = dynamic(
  () => import('@/components/common/DynamicFavicon').then(m => m.DynamicFavicon),
  { ssr: false }
);
const VisitorTracker = dynamic(
  () => import('@/components/common/VisitorTracker').then(m => m.VisitorTracker),
  { ssr: false }
);

// The chat button competes with the request form on booking pages
const NO_CHAT = ['/clinic/', '/dentist/', '/find-clinics', '/appointment/', '/review/', '/rq/', '/form/'];

export default function App({ Component, pageProps, router }: AppProps) {
  const showChat = !NO_CHAT.some((p) => router.pathname.startsWith(p));
  const fontClass = `${arabicFont.variable} ${displayFont.variable}`;
  // Dialogs and menus render in portals outside the wrapper below; give <body>
  // the font variables too so they use the site fonts
  useEffect(() => {
    document.body.classList.add(arabicFont.variable, displayFont.variable);
  }, []);
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <div className={fontClass} style={{ fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif" }}>
      <QueryClientProvider client={queryClient}>
        <HydrationBoundary state={pageProps.dehydratedState}>
          <AuthProvider>
            <AnalyticsProvider>
              <Component {...pageProps} />
              <MetaTagInjector />
              <Toaster />
              <Sonner />
              <VisitorTracker />
              <DynamicFavicon />
              <CriticalResourceLoader delay={3000} />
              {showChat && <PandaBot />}
            </AnalyticsProvider>
          </AuthProvider>
        </HydrationBoundary>
      </QueryClientProvider>
    </div>
  );
}
