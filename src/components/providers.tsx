"use client";

import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import enMessages from "@/locales/en-US";
import ptMessages from "@/locales/pt-PT";
import { validLocales } from "@/utils/valid-locales";

export default function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en-US";

  useEffect(() => {
    const activeLocale = validLocales.includes(locale) ? locale : "en-US";
    i18n.load({
      "en-US": enMessages.messages || enMessages,
      "pt-PT": ptMessages.messages || ptMessages,
    });
    i18n.activate(activeLocale);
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
