import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { WalletProvider } from "@/context/WalletContext";
import { CompareProvider } from "@/context/CompareContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { OnboardingProvider } from "@/context/OnboardingContext";
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import CompareDrawer from "@/components/CompareDrawer";
import OnboardingTour from "@/components/OnboardingTour";
import WebVitalsReporter from "@/components/WebVitalsReporter";
import OfflineBanner from "@/components/OfflineBanner";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import PushNotificationPrompt from "@/components/PushNotificationPrompt";
import ToasterClient from "@/components/ToasterClient";

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode
  params: { locale: string }
}) {
  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="bc_theme">
            <AuthProvider>
              <WalletProvider>
                <OnboardingProvider>
                  <NotificationProvider>
                    <CompareProvider>
                      <OfflineBanner />
                      <ServiceWorkerRegister />
                      <WebVitalsReporter />
                      {children}
                      <CompareDrawer />
                      <OnboardingTour />
                      <PushNotificationPrompt />
                      <ToasterClient />
                    </CompareProvider>
                  </NotificationProvider>
                </OnboardingProvider>
              </WalletProvider>
            </AuthProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
