/* eslint-disable tailwindcss/classnames-order */
/* eslint-disable prettier/prettier */
import { useEffect, useRef, useState } from "react";
import { FaCartArrowDown } from "react-icons/fa";
import { useShallow } from "zustand/react/shallow";

import { SkinCard } from "@/app/skinsback/components/skin-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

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

const Market = () => {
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
  } = useSkinsbackContext();
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );
  const [nameFilter, setNameFilter] = useState("");
  const debouncedSearchTerm = useDebounce(nameFilter, 300);

  const [priceRange, setPriceRange] = useState<string>("All");
  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );
  const observerRef = useRef<HTMLDivElement | null>(null);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skins, game]);

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  useEffect(() => {
    if (debouncedSearchTerm) {
      setSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, setSearch]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && skins.length > 0) {
          loadMore();
        }
      },
      {
        root: null,
        rootMargin: "200px", // Load more when 200px away from the bottom
        threshold: 0.1, // 10% of the target element is visible
      },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(observerRef.current); // Cleanup observer
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skins]);

  return (
    <div className="relative box-border flex min-h-screen w-full flex-col">
      {isMobile && (
        <div className="block">
          <div
            className="fixed bottom-[10vh] right-0 z-[99999] flex max-h-[44px] max-w-[40px] items-center justify-center rounded-l-lg bg-dark-main p-[10px] text-white"
            onClick={() => toggleModal(EModalType.MOBILECART, "open")}
          >
            <FaCartArrowDown size={20} color="#9999BB" />
          </div>
        </div>
      )}

      <div className="sticky top-5 z-50 my-2 flex flex-col items-center justify-center gap-4 align-middle md:flex-row">
        <div className="gradient-border flex w-full flex-col md:w-3/5">
          <input
            type="text"
            className="rounded-md border border-white/50 bg-dark-secondary px-3 py-2 text-white/50 focus:outline-none"
            placeholder="Search for items..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            onBlur={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select
          onValueChange={(value) => handlePriceRange(value)}
          defaultValue={priceRange.toString()}
          value={priceRange.toString()}
        >
          <SelectTrigger>
            <SelectValue placeholder="Sort Order" />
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
            <SelectValue placeholder="Sort Order" />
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

      {skins.length > 0 ? (
        <>
          <div className="mt-7 grid grid-cols-4 justify-center gap-5 overflow-hidden max-[1915px]:grid-cols-3 max-md:grid-cols-2">
            {skins.map((skin) => (
              <SkinCard
                key={`${skin.id}${skin.price}${skin.name}`}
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

export { Market };
