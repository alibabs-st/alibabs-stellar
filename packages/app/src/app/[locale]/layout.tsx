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
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages({ locale })

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Blocking script: sets dark class before first paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bc_theme');if(!t||t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="bc_theme">
            <AuthProvider>
              <WalletProvider>
                <OnboardingProvider>
                  <NotificationProvider>
                    <CompareProvider>
                      <OfflineBanner />
                      <ServiceWorkerRegister />
                      <WebVitalsReporter />
                      {/* pb-16 on mobile gives space above BottomNav */}
                      <div className="pb-16 md:pb-0">
                        {children}
                      </div>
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
