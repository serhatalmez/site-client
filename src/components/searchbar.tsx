"use client";

import { Search } from "lucide-react";
import { isBrowser } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Input, InputProps } from "./ui/input";

interface SearchbarProps extends InputProps {
  debounceDelay?: number;
  onSearch?: (query: string) => void;
  paramKey?: string;
}

const Searchbar = ({
  debounceDelay = 300,
  onSearch,
  paramKey = "search",
  ...props
}: SearchbarProps) => {
  const [query, setQuery] = useState("");
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // Debounce handler
  let debounceTimeout: NodeJS.Timeout;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      if (value === query) return;

      if (onSearch) {
        onSearch(value);
      }

      if (paramKey) {
        const params = new URLSearchParams(searchParams);

        if (value) {
          params.set(paramKey, value);
        } else {
          params.delete(paramKey);
        }

        replace(`${pathname}?${params.toString()}`);
      }
    }, debounceDelay);
  };

  return (
    <Input
      type="text"
      onChange={(e) => handleInputChange(e)}
      icon={<Search className="size-4 text-light-4" />}
      className="bg-dark-1"
      inputSize={"lg"}
      placeholder="Search..."
      {...props}
      defaultValue={searchParams.get("query")?.toString()}
    />
  );
};

export { Searchbar };

