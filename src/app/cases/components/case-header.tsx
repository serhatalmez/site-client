"use client";

import { memo, useCallback, useEffect, useState } from "react";

import { CaseTagSelector } from "@/components/case-tag-selector";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icons } from "@/constants/icons";

// Types
interface CasesHeaderProps {
  selectedTag: string;
  onSearchChange: (value: string) => void;
  onPriceRangeChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onTagChange: (value: string) => void;
}

// Constants
const PRICE_RANGES = [
  "All",
  "500.00+",
  "250.00 - 500.00",
  "100.00 - 250.00",
  "25.00 - 100.00",
  "10.00 - 25.00",
  "5.00 - 10.00",
  "0.50 - 5.00",
] as const;

const SORT_OPTIONS = ["Price Ascending", "Price Descending"] as const;

const DEBOUNCE_DELAY = 300;

// Memoized Components
const SearchInput = memo(
  ({ onChange }: { onChange: (value: string) => void }) => (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search Cases"
        className="h-9 w-full rounded-md border border-gray-light bg-gray-main p-2.5 pl-8 text-sm text-white placeholder:text-foreground"
        onChange={(e) => onChange(e.target.value)}
      />
      <Icons.Search className="absolute left-2.5 top-2.5 size-4 text-foreground" />
    </div>
  ),
);

SearchInput.displayName = "SearchInput";

const PriceRangeSelect = memo(
  ({ onChange }: { onChange: (value: string) => void }) => (
    <Select onValueChange={onChange}>
      <SelectTrigger className="h-9 border-gray-light bg-gray-main">
        <SelectValue placeholder="Price Range" />
      </SelectTrigger>
      <SelectContent>
        {PRICE_RANGES.map((range) => (
          <SelectItem key={range} value={range}>
            {range}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
);

PriceRangeSelect.displayName = "PriceRangeSelect";

const SortSelect = memo(
  ({ onChange }: { onChange: (value: string) => void }) => (
    <Select onValueChange={onChange}>
      <SelectTrigger className="h-9 border-gray-light bg-gray-main">
        <SelectValue placeholder="Sort By" />
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
);

SortSelect.displayName = "SortSelect";

// Main Component
export const CasesHeader = ({
  selectedTag,
  onSearchChange,
  onPriceRangeChange,
  onSortChange,
  onTagChange,
}: CasesHeaderProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Handlers
  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const handlePriceSelect = useCallback(
    (value: string) => {
      onPriceRangeChange(value);
    },
    [onPriceRangeChange],
  );

  const handleSortSelect = useCallback(
    (value: string) => {
      onSortChange(value);
    },
    [onSortChange],
  );

  // Search debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      onSearchChange(searchTerm);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, onSearchChange]);

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="flex w-full flex-col items-center gap-2 lg:flex-row">
        <SearchInput onChange={handleSearchChange} />
        <div className="flex w-full gap-2">
          <PriceRangeSelect onChange={handlePriceSelect} />
          <SortSelect onChange={handleSortSelect} />
        </div>
      </div>
      <CaseTagSelector selectedTag={selectedTag} setSelectedTag={onTagChange} />
    </div>
  );
};
