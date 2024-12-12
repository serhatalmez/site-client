"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import { CaseCard } from "@/app/cases/components/case-card";
import { CasesHeader } from "@/app/cases/components/case-header";
import { useBattleContext } from "@/contexts/BattleContext";
import type { ICase } from "@/features/battles/types";

const Cases = () => {
  const { getCases } = useBattleContext();
  const [cases, setCases] = useState<ICase[]>([]);
  const [sortOption, setSortOption] = useState<string>("Price Ascending");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [areImagesLoaded, setAreImagesLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadCases = async () => {
      try {
        const fetchedCases = await getCases();

        if (!mounted) return;
        setCases(fetchedCases);

        const imagePromises = fetchedCases.slice(0, 15).map((case_) => {
          return new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = case_.imageUrl;
          });
        });

        await Promise.all(imagePromises);
        if (!mounted) return;
        setAreImagesLoaded(true);
      } catch (error) {
        if (!mounted) return;
      } finally {
        if (!mounted) return;
        setIsLoading(false);
      }
    };

    loadCases();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredAndSortedCases = useMemo(() => {
    return cases
      .filter((crate) => {
        const nameMatch = crate.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        if (priceRange === "All") return nameMatch;

        const [min, max] = priceRange.split("-").map(Number);
        return nameMatch && crate.price >= min && crate.price <= max;
      })
      .sort((a, b) => {
        switch (sortOption) {
          case "Price Descending":
            return b.price - a.price;
          case "Price Ascending":
            return a.price - b.price;
          default:
            return 0;
        }
      });
  }, [cases, searchTerm, priceRange, sortOption]);

  if (isLoading || !areImagesLoaded) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="size-32 animate-spin rounded-full border-b-2 border-gray-900" />
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div className="mx-auto mt-8 w-full max-w-[1900px] px-4">
        <CasesHeader
          onSortChange={setSortOption}
          onSearchChange={setSearchTerm}
          onPriceRangeChange={setPriceRange}
        />
        <div className="mt-8 w-full">
          <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(280px,1fr))] place-items-center gap-6">
            {filteredAndSortedCases.map((case_, index) => (
              <motion.div
                key={`${case_.id}-${sortOption}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="w-[280px]"
              >
                <CaseCard case={case_} />
              </motion.div>
            ))}
          </div>
        </div>
        {filteredAndSortedCases.length === 0 && (
          <div className="mt-8 text-center text-gray-400">
            No cases found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Cases;
