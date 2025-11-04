"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { VOLATILITY_COLORS } from "@/app/cases/utils/volatility";
import { Input } from "@/components/ui/input";
import { RangeSlider } from "@/components/ui/range-slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import CoinIcon from "@/icons/coin.svg";
import HighestPrice from "@/icons/highest_price.svg";
import LowestPrice from "@/icons/lowest_price.svg";
import MostPopular from "@/icons/most_popular.svg";
import Newest from "@/icons/newest.svg";
import { cn } from "@/lib/utils";
// Types
interface CasesHeaderFilterState {
  searchTerm: string;
  priceRange: [number, number];
  volatilityRangePercent: [number, number];
  selectedTag: string;
  sortOption: string;
}

interface CasesHeaderProps {
  filter: {
    searchTerm: string;
    priceRange: [number, number];
    volatilityRangePercent: [number, number];
    selectedTag: string;
    sortOption: string;
  };
  setFilter: React.Dispatch<React.SetStateAction<CasesHeaderFilterState>>;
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

const DEBOUNCE_DELAY = 300;

// Main Component
export const CasesHeader = ({ filter, setFilter }: CasesHeaderProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(
    filter.priceRange,
  );
  const [localVolatilityRange, setLocalVolatilityRange] = useState<
    [number, number]
  >(filter.volatilityRangePercent);

  const { isMobile, isTablet } = useDeviceSize();

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm !== filter.searchTerm) {
        setFilter({ ...filter, searchTerm });
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, filter, setFilter]);

  useEffect(() => {
    setLocalPriceRange(filter.priceRange);
  }, [filter.priceRange]);

  useEffect(() => {
    setLocalVolatilityRange(filter.volatilityRangePercent);
  }, [filter.volatilityRangePercent]);

  useEffect(() => {
    const id = setTimeout(() => {
      if (
        localPriceRange[0] !== filter.priceRange[0] ||
        localPriceRange[1] !== filter.priceRange[1]
      ) {
        setFilter((prev) => ({ ...prev, priceRange: localPriceRange }));
      }
    }, DEBOUNCE_DELAY);
    return () => clearTimeout(id);
  }, [localPriceRange, filter.priceRange, setFilter]);

  useEffect(() => {
    const id = setTimeout(() => {
      if (
        localVolatilityRange[0] !== filter.volatilityRangePercent[0] ||
        localVolatilityRange[1] !== filter.volatilityRangePercent[1]
      ) {
        setFilter((prev) => ({
          ...prev,
          volatilityRangePercent: localVolatilityRange,
        }));
      }
    }, DEBOUNCE_DELAY);
    return () => clearTimeout(id);
  }, [localVolatilityRange, filter.volatilityRangePercent, setFilter]);

  return (
    //mobile use column layout
    <div
      className={cn(
        "flex w-full flex-col items-center gap-2 lg:flex-row",
        isMobile || isTablet ? "flex-col" : "flex-row",
      )}
    >
      <div
        className={cn("relative", isMobile || isTablet ? "w-full" : "w-1/3")}
      >
        <Input
          type="text"
          placeholder={i18n._({
            id: "case.search.placeholder",
            message: "Search for cases...",
          })}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="h-12"
          icon={<Search className="size-4 text-light-4" />}
          variant={"secondary"}
        />
      </div>

      <div
        className={cn(
          "flex w-full flex-row gap-2 md:w-5/6",
          isMobile || isTablet ? "flex-col" : "flex-row ",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-1 rounded-lg bg-dark-2 p-2",
            isMobile || isTablet ? "w-full" : "w-2/3",
          )}
        >
          <div className="h-6- flex items-center justify-between text-xs text-white">
            <span className="flex items-center gap-1">
              <Trans id="cases.header.price_range">Price </Trans>
              <CoinIcon className="size-3" />
            </span>
            <span className="flex items-center gap-1">
              {localPriceRange[0]} - {localPriceRange[1]}
            </span>
          </div>
          <RangeSlider
            min={0}
            max={1500}
            minGap={100}
            value={localPriceRange}
            onValueChange={(val) => setLocalPriceRange(val as [number, number])}
          />
        </div>
        <div
          className={cn(
            "flex flex-col gap-1 rounded-lg bg-dark-2 p-2",
            isMobile || isTablet ? "w-full" : "w-2/3",
          )}
        >
          <div className="flex items-center justify-between text-xs text-white">
            <span>
              <Trans id="cases.header.volatility">Risk</Trans>
            </span>
            <span>
              {Math.round(filter.volatilityRangePercent[0])}% -{" "}
              {Math.round(filter.volatilityRangePercent[1])}%
            </span>
          </div>
          <RangeSlider
            variant="percent"
            value={localVolatilityRange}
            onValueChange={(val) =>
              setLocalVolatilityRange(val as [number, number])
            }
            segments={[
              { from: 0, to: 25, className: VOLATILITY_COLORS.L },
              { from: 25, to: 50, className: VOLATILITY_COLORS.M },
              { from: 50, to: 75, className: VOLATILITY_COLORS.H },
              { from: 75, to: 100, className: VOLATILITY_COLORS.E },
            ]}
            minGap={10}
          />
        </div>
        <Select
          onValueChange={(value) => setFilter({ ...filter, sortOption: value })}
          value={filter.sortOption.toString()}
        >
          <SelectTrigger size="sm" className="h-12 shadow-none" variant="dark">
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
    </div>
  );
};
