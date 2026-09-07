'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';
import { config } from '@/lib/wagmi';
import { useState, useEffect } from 'react';
import { I18nProvider } from '@/i18n';
import { Onboarding, useOnboarding } from '@/components/Onboarding';
import { ChatWidget } from '@/components/ChatWidget';

function OnboardingWrapper() {
  const { show, open, close } = useOnboarding();

  useEffect(() => {
    const handler = () => open();
    window.addEventListener('polywin:open-guide', handler);
    return () => window.removeEventListener('polywin:open-guide', handler);
  }, [open]);

  return <Onboarding show={show} onClose={close} />;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <I18nProvider>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider
            theme={darkTheme({
              accentColor: '#c9a84c',
              accentColorForeground: '#0c0e12',
              borderRadius: 'medium',
              fontStack: 'system',
            })}
          >
            {children}
            <OnboardingWrapper />
            <ChatWidget />
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </I18nProvider>
  );
}
