"use client";

import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { changeLocale, getClientLocale } from "@/utils/locale";
import {
  languageConfigs,
  type ValidLocale,
} from "@/utils/locale/valid-locales";

interface LanguageSelectorProps {
  className?: string;
  showNativeName?: boolean;
}

const LANGUAGES = Object.values(languageConfigs);

export function LanguageSelector({
  className = "",
  showNativeName = false,
}: LanguageSelectorProps) {
  const { i18n } = useLingui();
  const [currentLocale, setCurrentLocale] =
    useState<ValidLocale>(getClientLocale());

  useEffect(() => {
    // Update state when locale changes
    const checkLocale = () => {
      const locale = getClientLocale();
      if (locale !== currentLocale) {
        setCurrentLocale(locale);
      }
    };

    // Check on mount
    checkLocale();

    // Listen for changes
    window.addEventListener("focus", checkLocale);

    return () => {
      window.removeEventListener("focus", checkLocale);
    };
  }, [currentLocale]);

  const currentLanguage = languageConfigs[currentLocale];

  const handleLanguageChange = (newLocale: ValidLocale) => {
    if (newLocale !== currentLocale) {
      changeLocale(newLocale);
    }
  };

  return (
    <div className={className}>
      <Select
        value={currentLocale}
        onValueChange={(value: ValidLocale) => {
          handleLanguageChange(value);
        }}
      >
        <SelectTrigger className="h-8 basis-auto bg-inherit hover:bg-dark-2">
          <SelectValue asChild>
            <span className="text-sm font-semibold">
              <span className="mr-2">{currentLanguage?.flag}</span>
              {showNativeName
                ? currentLanguage?.nativeName
                : currentLanguage?.name}
            </span>
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="!w-[200px]">
          {LANGUAGES.map((language) => (
            <SelectItem
              key={language.code}
              value={language.code}
              icon={<span>{language.flag}</span>}
            >
              {showNativeName ? language.nativeName : language.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
