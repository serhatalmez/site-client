"use client";

import { useLingui } from "@lingui/react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { changeLocale, getClientLocale } from "@/utils/locale";
import { FLAG_IMAGES } from "@/utils/locale/flag-constants";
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
              <Image
                src={FLAG_IMAGES[currentLanguage?.flag]?.dataUrl || ""}
                alt={`${currentLanguage?.name} flag`}
                width={FLAG_IMAGES[currentLanguage?.flag]?.width || 16}
                height={FLAG_IMAGES[currentLanguage?.flag]?.height || 12}
                className="mr-2 inline-block"
              />
              {showNativeName
                ? currentLanguage?.nativeName
                : currentLanguage?.name}
            </span>
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="!w-[175px] items-center">
          {LANGUAGES.map((language) => (
            <SelectItem
              key={language.code}
              value={language.code}
              icon={
                <Image
                  src={FLAG_IMAGES[language.flag]?.dataUrl || ""}
                  alt={`${language.name} flag`}
                  width={FLAG_IMAGES[language?.flag]?.width || 16}
                  height={FLAG_IMAGES[language?.flag]?.height || 12}
                  className="mr-2 inline-block"
                />
              }
            >
              {showNativeName ? language.nativeName : language.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
