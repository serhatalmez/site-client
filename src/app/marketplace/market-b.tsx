/* eslint-disable tailwindcss/classnames-order */
/* eslint-disable prettier/prettier */
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaCartArrowDown } from "react-icons/fa";

import { SkinCardSkeleton } from "@/app/skinsback/components/skin-card-skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { SkinCardThemeB } from "../skinsback/components/skin-card-theme-b";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

const MarketThemeB = () => {
  const {
    skins,
    addToCart,
    removeFromCart,
    setSearch,
    setMinPrice,
    setMaxPrice,
    setPage,
    sort,
    setSort,
    setGame,
    game,
    isLoading,
  } = useSkinsbackContext();
  const { isTablet } = useDeviceSize();
  const [nameFilter, setNameFilter] = useState("");
  const debouncedSearchTerm = useDebounce(nameFilter, 300);

  const [priceRange, setPriceRange] = useState<string>("All");
  const mobileCartModal = useModal(EModalType.MOBILECART);
  const observerRef = useRef<HTMLDivElement | null>(null);

  const loadMore = useCallback(() => {
    setPage((prev) => prev + 1);
  }, [setPage]);

  const handlePriceRange = (range: string) => {
    setPriceRange(range);
    switch (range) {
      case "All":
        setMinPrice(null);
        setMaxPrice(null);
        break;
      case "500.00+":
        setMinPrice(500);
        setMaxPrice(null);
        break;
      case "250.00 - 500.00":
        setMinPrice(250);
        setMaxPrice(500);
        break;
      case "100.00 - 250.00":
        setMinPrice(100);
        setMaxPrice(250);
        break;
      case "25.00 - 100.00":
        setMinPrice(25);
        setMaxPrice(100);
        break;
      case "10.00 - 25.00":
        setMinPrice(10);
        setMaxPrice(25);
        break;
      case "5.00 - 10.00":
        setMinPrice(5);
        setMaxPrice(10);
        break;
      case "0.00 - 5.00":
        setMinPrice(0);
        setMaxPrice(5);
        break;
    }
  };

  useEffect(() => {
    if (skins.length === 0 && !game) {
      setGame("cs2");
    }
  }, [skins, game, setGame]);

  useEffect(() => {
    setSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearch]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && skins.length > 0 && !isLoading) {
          loadMore();
        }
      },
      {
        root: null,
        rootMargin: "100px", // Reduced from 200px to prevent premature loading
        threshold: 0.1,
      },
    );

    const currentObserverRef = observerRef.current;
    if (currentObserverRef) {
      observer.observe(currentObserverRef);
    }

    return () => {
      if (currentObserverRef) {
        observer.unobserve(currentObserverRef);
      }
      observer.disconnect();
    };
  }, [loadMore, skins.length, isLoading]); // Fixed dependencies

  return (
    <div className="relative box-border flex w-full flex-col main-padding">
      <div className="flex items-center gap-2">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="size-full" />
          </Button>
        </Link>
        <span className="text-light-1 text-xl font-medium">
          <Trans id="marketplace.title">Marketplace</Trans>
        </span>
      </div>
      <div className="sticky top-5 z-50 flex mb-4 mt-6 flex-col items-center justify-between gap-4 w-full md:flex-row">
        <div className="flex w-full flex-col">
          <Input
            type="text"
            placeholder={i18n._({
              id: "market.search.items",
              message: "Search for items...",
            })}
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            variant="secondary"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Select
            onValueChange={(value) => handlePriceRange(value)}
            defaultValue={priceRange.toString()}
            value={priceRange.toString()}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={<Trans id="sort.order">Sort Order</Trans>}
              />
            </SelectTrigger>
            <SelectContent className="z-[100]">
              {[
                "All",
                "500.00+",
                "250.00 - 500.00",
                "100.00 - 250.00",
                "25.00 - 100.00",
                "10.00 - 25.00",
                "5.00 - 10.00",
                "0.00 - 5.00",
              ].map((row) => (
                <SelectItem key={row} value={row.toString()}>
                  {row}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            onValueChange={(value) =>
              setSort(value === "Descending" ? "desc" : "asc")
            }
            defaultValue={sort === "desc" ? "Descending" : "Ascending"}
            value={sort === "desc" ? "Descending" : "Ascending"}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={<Trans id="sort.order">Sort Order</Trans>}
              />
            </SelectTrigger>
            <SelectContent className="z-[100]">
              {["Ascending", "Descending"].map((row) => (
                <SelectItem key={row} value={row.toString()}>
                  {row}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading && skins.length === 0 ? (
        <SkinCardSkeleton count={12} layout="grid" />
      ) : skins.length > 0 ? (
        <>
          <div className="grid grid-cols-6 justify-center gap-5  max-[1915px]:grid-cols-3 max-md:grid-cols-2">
            {skins.map((skin) => (
              <SkinCardThemeB
                key={`${skin.id}${skin.price}${skin.name}-t`}
                skin={skin}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                inCart={false}
              />
            ))}
          </div>
          <div ref={observerRef} className="h-1" />
        </>
      ) : (
        <div className="flex size-full items-center justify-center">
          Loading
        </div>
      )}
    </div>
  );
};

export { MarketThemeB };

