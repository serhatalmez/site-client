"use client";

import { StaticSelectOptionsType } from "@/features/app/types/select";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

interface StaticOptionSelectProps<
  Options extends StaticSelectOptionsType,
  k extends keyof Options,
> {
  options: Options;
  onChange?: (value: k) => void;
  value?: k;
  placeholder?: string;
  paramKey?: string;
}

const StaticOptionSelect = <
  Options extends StaticSelectOptionsType,
  k extends keyof Options,
>({
  options,
  value,
  onChange,
  placeholder,
  paramKey,
}: StaticOptionSelectProps<Options, k>) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const params = new URLSearchParams(searchParams);

  const [internalValue, setInternalValue] = useState<k | undefined>(
    (params.get(paramKey || "")?.toUpperCase() as k | undefined) || value,
  );

  const handleValueChange = (newValue: k) => {
    setInternalValue(newValue);
    onChange?.(newValue);

    if (paramKey) {
      const params = new URLSearchParams(searchParams);

      if (value) {
        params.set(paramKey, newValue.toString().toLocaleLowerCase());
      } else {
        params.delete(paramKey);
      }

      replace(`${pathname}?${params.toString()}`);
    }
  };

  return (
    <Select
      onValueChange={(value) => handleValueChange(value as k)}
      value={internalValue as string | undefined}
    >
      <SelectTrigger variant="secondary" className="w-full">
        <SelectValue placeholder={placeholder} className="truncate" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(options).map(([key, option]) => (
          <SelectItem
            key={key}
            value={key}
            className={option.selectedClassName}
            icon={option.icon ? <option.icon /> : undefined}
          >
            {option.label.message}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export { StaticOptionSelect };
