"use client";

import { useLingui } from "@lingui/react";
import { usePathname, useRouter } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  addLocaleToPathname,
  getLocaleFromPathname,
  languageConfigs,
  removeLocaleFromPathname,
  type ValidLocale,
} from "@/utils/valid-locales";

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
  const router = useRouter();
  const pathname = usePathname();

  const currentLocale = getLocaleFromPathname(pathname);
  const currentLanguage = languageConfigs[currentLocale];

  const handleLanguageChange = (newLocale: ValidLocale) => {
    const pathWithoutLocale = removeLocaleFromPathname(pathname);
    const newPath = addLocaleToPathname(pathWithoutLocale, newLocale);

    // Navigate to new path
    router.push(newPath);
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
