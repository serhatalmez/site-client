"use client";

import { useCallback, useEffect, useState } from "react";

import { changeLocale, getClientLocale } from "@/utils/locale";
import type { ValidLocale } from "@/utils/locale/valid-locales";

export function useLocale() {
  const [locale, setLocale] = useState<ValidLocale>(getClientLocale());

  useEffect(() => {
    const checkLocaleChange = () => {
      const currentLocale = getClientLocale();
      if (currentLocale !== locale) {
        setLocale(currentLocale);
      }
    };

    checkLocaleChange();

    window.addEventListener("storage", checkLocaleChange);
    window.addEventListener("focus", checkLocaleChange);

    return () => {
      window.removeEventListener("storage", checkLocaleChange);
      window.removeEventListener("focus", checkLocaleChange);
    };
  }, [locale]);

  const setLocaleWithRefresh = useCallback((newLocale: ValidLocale) => {
    changeLocale(newLocale);
  }, []);

  return {
    locale,
    setLocale: setLocaleWithRefresh,
  };
}
