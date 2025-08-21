"use client";

import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import enMessages from "@/locales/en-US";
import ptMessages from "@/locales/pt-PT";
import { getClientLocale } from "@/utils/locale/client";
import type { ValidLocale } from "@/utils/locale/valid-locales";

interface LocaleProviderProps {
  children: ReactNode;
  initialLocale?: ValidLocale;
}

// singleton to ensure i18n is only initialized once
class I18nManager {
  private static instance: I18nManager;
  private isInitialized = false;
  private currentLocale: ValidLocale | null = null;

  static getInstance(): I18nManager {
    if (!I18nManager.instance) {
      I18nManager.instance = new I18nManager();
    }
    return I18nManager.instance;
  }

  initialize(locale: ValidLocale) {
    if (!this.isInitialized) {
      i18n.load({
        "en-US": enMessages.messages || enMessages,
        "pt-PT": ptMessages.messages || ptMessages,
      });
      this.isInitialized = true;
    }

    if (this.currentLocale !== locale) {
      i18n.activate(locale);
      this.currentLocale = locale;
    }
  }

  isReady() {
    return this.isInitialized;
  }
}

const i18nManager = I18nManager.getInstance();

export function LocaleProvider({
  children,
  initialLocale,
}: LocaleProviderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const locale = initialLocale || getClientLocale();
    i18nManager.initialize(locale);
    setIsLoaded(true);
  }, [initialLocale]);

  // Don't render until i18n is loaded to prevent flashing
  if (!isLoaded) {
    return null;
  }

  return <I18nProvider i18n={i18n}>{children}</I18nProvider>;
}
