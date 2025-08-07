"use client";

import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TAG_OPTIONS } from "@/features/battles/constants";
import HighestPrice from "@/icons/highest_price.svg";
import LowestPrice from "@/icons/lowest_price.svg";
import MostPopular from "@/icons/most_popular.svg";
import Newest from "@/icons/newest.svg";

// Types
interface CasesHeaderProps {
  filter: {
    searchTerm: string;
    priceRange: string;
    selectedTag: string;
    sortOption: string;
  };
  setFilter: (filter: CasesHeaderProps["filter"]) => void;
}

const SORT_OPTIONS = [
  {
    label: <Trans id="cases.header.sort_price_asc">Lowest Price</Trans>,
    icon: <LowestPrice className="size-4" />,
  },
  {
    label: <Trans id="cases.header.sort_price_desc">Highest Price</Trans>,
    icon: <HighestPrice className="size-4" />,
  },
  {
    label: <Trans id="cases.header.sort_newest">Newest</Trans>,
    icon: <Newest className="size-4" />,
    disabled: true,
  },
  {
    label: <Trans id="cases.header.sort_most_popular">Most Popular</Trans>,
    icon: <MostPopular className="size-4" />,
    disabled: true,
  },
];

// Constants
const PRICE_RANGES = [
  t`All`,
  "500.00+",
  "250.00 - 500.00",
  "100.00 - 250.00",
  "25.00 - 100.00",
  "10.00 - 25.00",
  "5.00 - 10.00",
  "0.50 - 5.00",
] as const;

const DEBOUNCE_DELAY = 300;

// Main Component
export const CasesHeader = ({ filter, setFilter }: CasesHeaderProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Handlers
  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  // Search debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm !== filter.searchTerm) {
        setFilter({ ...filter, searchTerm });
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, filter, setFilter]);
  const placeHolderText = (
    <Trans id="case.search.placeholder">Search for cases...</Trans>
  );
  return (
    <div className="flex w-full flex-col items-center gap-2 lg:flex-row">
      <div className="relative w-full">
        <Input
          type="text"
          placeholder={placeHolderText}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="h-10 pl-9"
          icon={<Search className="size-4 text-light-4" />}
          variant={"secondary"}
        />
      </div>
      <div className="flex w-full gap-3 max-md:flex-col">
        <div className="flex flex-row gap-3 md:w-2/3">
          <Select
            onValueChange={(value) =>
              setFilter({ ...filter, priceRange: value })
            }
            value={filter.priceRange}
          >
            <SelectTrigger
              size="sm"
              className="h-10 truncate shadow-none"
              variant="battleSortBy"
            >
              <SelectValue
                placeholder={<Trans id="any.price">All</Trans>}
                className="truncate"
              />
            </SelectTrigger>
            <SelectContent>
              {PRICE_RANGES.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            onValueChange={(value) =>
              setFilter({ ...filter, sortOption: value })
            }
            value={filter.sortOption.toString()}
          >
            <SelectTrigger
              size="sm"
              className="h-10 shadow-none"
              variant="battleSortBy"
            >
              <SelectValue placeholder={<Trans id="sort.by">Sort By</Trans>} />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option, index) => (
                <SelectItem
                  key={index}
                  value={index.toString()}
                  icon={option.icon}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Select
          onValueChange={(value) =>
            setFilter({ ...filter, selectedTag: value })
          }
          value={filter.selectedTag || "ALL_TAGS"}
        >
          <SelectTrigger
            variant="battleSortBy"
            size="sm"
            className="h-10 shadow-none md:w-1/3"
          >
            <SelectValue
              placeholder={<Trans id="case.header.any.risk">Any Risk</Trans>}
            />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(TAG_OPTIONS).map(([key, tag]) => (
              <SelectItem key={key} value={key} className={tag.selectClassName}>
                <div className="flex flex-row items-center gap-2 ">
                  <span className="truncate">
                    <Trans id={tag.labelId}>{tag.labelDefault}</Trans>
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
