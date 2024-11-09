"use client";

import { useEffect, useState, useRef } from "react";
import { Icons } from "@/constants/icons";

interface CasesHeaderProps {
  onSearchChange: (value: string) => void;
  onPriceRangeChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const PRICE_RANGES = [
  "All",
  "500.00+",
  "250.00 - 500.00",
  "100.00 - 250.00",
  "25.00 - 100.00",
  "10.00 - 25.00",
  "5.00 - 10.00",
  "0.50 - 5.00",
];

const sortOptions = ["Price Ascending", "Price Descending"];

export const CasesHeader = ({
  onSearchChange,
  onPriceRangeChange,
  onSortChange,
}: CasesHeaderProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isPriceDropdownOpen, setIsPriceDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState("Price Range");
  const [selectedSort, setSelectedSort] = useState("Sort By");

  const priceDropdownRef = useRef<HTMLDivElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        priceDropdownRef.current &&
        !priceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsPriceDropdownOpen(false);
      }
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSortDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, onSearchChange]);

  return (
    <div className="flex h-9 w-full flex-row items-center gap-3.5">
      {/* Search Bar */}
      <div className="relative flex h-8 w-[854px] flex-row items-center rounded-md border border-[#1C1C1C] bg-[#141414] shadow-[0px_3px_4px_-2px_rgba(0,0,0,0.15)]">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent px-2.5 text-sm text-white/50 outline-none placeholder:text-white/50"
        />
        <div className="pointer-events-none absolute left-2.5 flex items-center opacity-50">
          {!searchTerm && (
            <>
              <Icons.Search className="h-13 w-13" />
              <span className="ml-2 text-xs font-normal text-white">
                Search
              </span>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex h-9 w-[276px] flex-row items-start gap-4">
        {/* Price Range Dropdown */}
        <div className="relative" ref={priceDropdownRef}>
          <button
            onClick={() => setIsPriceDropdownOpen(!isPriceDropdownOpen)}
            className="flex h-9 w-[175px] flex-row items-center justify-between rounded-md border border-[#1C1C1C] bg-[#0F0F0F] p-2.5 shadow-[0px_3px_4px_-2px_rgba(0,0,0,0.15)]"
          >
            <span className="text-sm font-normal text-white/50">
              {selectedPrice}
            </span>
            <Icons.ArrowDown className={`h-2 w-2 transform`} />
          </button>

          {isPriceDropdownOpen && (
            <div className="absolute top-full z-50 mt-1 w-full rounded-md border border-[#1C1C1C] bg-[#0F0F0F] shadow-lg">
              {PRICE_RANGES.map((range) => (
                <div
                  key={range}
                  className="flex items-center hover:bg-[#1C1C1C]"
                >
                  <Icons.Coin className="ml-2.5 h-4 w-4 text-white/50" />
                  <button
                    className="w-full px-2.5 py-2 text-left text-sm text-white/50 hover:text-white"
                    onClick={() => {
                      setSelectedPrice(range);
                      onPriceRangeChange(range);
                      setIsPriceDropdownOpen(false);
                    }}
                  >
                    {range}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative" ref={sortDropdownRef}>
          <button
            onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
            className="flex h-9 w-[146px] flex-row items-center justify-between rounded-md border border-[#1C1C1C] bg-[#0F0F0F] p-2.5 shadow-[0px_3px_4px_-2px_rgba(0,0,0,0.15)]"
          >
            <span className="text-sm font-normal text-white/50">
              {selectedSort}
            </span>
            <Icons.ArrowDown className={`h-2 w-2 transform`} />
          </button>

          {isSortDropdownOpen && (
            <div className="absolute top-full z-50 mt-1 w-full rounded-md border border-[#1C1C1C] bg-[#0F0F0F] shadow-lg">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  className="w-full px-2.5 py-2 text-left text-sm text-white/50 hover:bg-[#1C1C1C] hover:text-white"
                  onClick={() => {
                    setSelectedSort(option);
                    onSortChange(option);
                    setIsSortDropdownOpen(false);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
