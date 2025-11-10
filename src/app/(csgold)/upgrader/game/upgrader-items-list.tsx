import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Coin from "@/icons/coin.svg";
import HighestPrice from "@/icons/highest_price.svg";
import LowestPrice from "@/icons/lowest_price.svg";

const PRICE_RANGES = [
  { label: msg`All`, min: null, max: null },
  { label: "500.00+", min: 500, max: null },
  { label: "250.00 - 500.00", min: 250, max: 500 },
  { label: "100.00 - 250.00", min: 100, max: 250 },
  { label: "25.00 - 100.00", min: 25, max: 100 },
  { label: "10.00 - 25.00", min: 10, max: 25 },
  { label: "5.00 - 10.00", min: 5, max: 10 },
  { label: "0.50 - 5.00", min: 0.5, max: 5 },
] as const;

const SORT_OPTIONS = [
  {
    value: "asc",
    label: msg`Price Ascending`,
    icon: <LowestPrice className="size-[14px] text-yellow-2" />,
  },
  {
    value: "desc",
    label: msg`Price Descending`,
    icon: <HighestPrice className="size-[14px] text-yellow-2" />,
  },
] as const;

import { i18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import ItemCard from "@/app/(csgold)/battles/[id]/components/item-cards/item-card";
import type { UpgraderSkinInterface } from "@/features/upgrader/types";
import SearchIcon from "@/icons/search.svg";
import { getPriceColorKey } from "@/utils/price-to-color";
const UpgraderItemsList = ({
  handleSelectSkin,
  currentPlayAmount,
  initialData,
}: {
  handleSelectSkin: (skin: UpgraderSkinInterface, value: number) => void;
  currentPlayAmount: number;
  initialData: UpgraderSkinInterface[];
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    priceRange: 0,
    sortOption: "desc" as "asc" | "desc",
  });

  useEffect(() => {
    setSearchQuery("");
    setFilters({
      priceRange: 0,
      sortOption: "desc",
    });
  }, [initialData]);

  const filterData = (data: UpgraderSkinInterface[]) => {
    return data.filter((item) => {
      const { min, max } = PRICE_RANGES[filters.priceRange];
      const matchesPriceRange =
        (min === null || item.price >= min) &&
        (max === null || item.price < max);
      return matchesPriceRange;
    });
  };

  const sortData = (data: UpgraderSkinInterface[]) => {
    if (filters.sortOption === "asc") {
      return data.sort((a, b) => a.price - b.price);
    } else if (filters.sortOption === "desc") {
      return data.sort((a, b) => b.price - a.price);
    }
    return data;
  };

  const filteredData = filterData(initialData);
  const sortedData = sortData(filteredData).filter(
    (item) =>
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false,
  );
  const displayData = sortedData.length > 0 ? sortedData : initialData;

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full justify-between gap-3 max-md:flex-col">
        <div className="flex w-full items-center gap-2 rounded bg-dark-2 px-4 py-3">
          <SearchIcon className="size-4 text-light-4" />
          <Input
            type="text"
            placeholder={i18n._({
              id: "upgrade.search.items",
              message: "Search items...",
            })}
            className="h-fit w-full bg-transparent p-0 text-light-3 placeholder:text-light-5 focus:outline-none"
            variant="transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex w-2/4 items-center gap-3 max-md:w-full">
          <Select
            value={filters.priceRange.toString() || "All"}
            onValueChange={(value) => {
              setFilters((prev) => ({ ...prev, priceRange: Number(value) }));
            }}
          >
            <SelectTrigger className="size-full rounded bg-dark-2 text-xs max-md:h-10 max-md:w-full">
              <SelectValue
                placeholder={<Trans id="price.range.all">All</Trans>}
              />
            </SelectTrigger>
            <SelectContent>
              {PRICE_RANGES.map((range, index) => (
                <SelectItem
                  key={index}
                  value={index.toString()}
                  className="text-xs"
                  icon={<Coin className="size-4" />}
                >
                  {typeof range.label === "string"
                    ? range.label
                    : i18n._(range.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.sortOption}
            onValueChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                sortOption: value as "asc" | "desc",
              }))
            }
          >
            <SelectTrigger className="size-full truncate rounded bg-dark-2 text-xs max-md:h-10 max-md:w-full">
              <SelectValue placeholder={i18n._(msg`Price Descending`)} />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option, index) => (
                <SelectItem
                  key={index}
                  value={option.value}
                  className="text-xs"
                  icon={option.icon}
                >
                  {i18n._(option.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="hide-scrollbar relative mt-0 grid h-[calc(238px*3)] w-full grid-cols-2 justify-between gap-3 overflow-scroll md:grid-cols-4 lg:grid-cols-7">
        {displayData.length === 0 ? (
          <div className="col-span-7 flex items-center justify-center pt-12 text-light-3">
            <Trans id="upgrade.noItemsFound">No items found</Trans>
          </div>
        ) : (
          <>
            {displayData.slice().map((item) => {
              item.color = getPriceColorKey(item.price, 100);

              return (
                <div key={item.id} className="w-full min-w-0">
                  <ItemCard
                    onClick={() => handleSelectSkin(item, item.price)}
                    item={{
                      ...item,
                      name: item.name || "",
                      odds: 0,
                      ticketStart: 0,
                      ticketEnd: 0,
                      imageUrl: item.imageUrl || "",
                      price: item.price || 0,
                      color: item.color || "white",
                    }}
                    upgrader={true}
                  />
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default UpgraderItemsList;
