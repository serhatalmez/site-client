"use client";

import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import enMessages from "@/locales/en-US";
import ptMessages from "@/locales/pt-PT";
import { getClientLocale } from "@/utils/locale/client";
import type { ValidLocale } from "@/utils/locale/valid-locales";

interface ProvidersProps {
  children: ReactNode;
  initialLocale?: ValidLocale;
}

export default function Providers({ children, initialLocale }: ProvidersProps) {
  const [locale, setLocale] = useState<ValidLocale>(
    initialLocale || getClientLocale(),
  );

  useEffect(() => {
    i18n.load({
      "en-US": enMessages.messages || enMessages,
      "pt-PT": ptMessages.messages || ptMessages,
    });

    i18n.activate(locale);
  }, [locale]);

  useEffect(() => {
    const checkLocaleChange = () => {
      const currentLocale = getClientLocale();
      if (currentLocale !== locale) {
        setLocale(currentLocale);
      }
    };

    window.addEventListener("focus", checkLocaleChange);

    const interval = setInterval(checkLocaleChange, 1000);

    return () => {
      window.removeEventListener("focus", checkLocaleChange);
      clearInterval(interval);
    };
  }, [locale]);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            retry: false,
          },
        },
      }),
  );

  return (
    <I18nProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </I18nProvider>
  );
}
