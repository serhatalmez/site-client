"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useBattleContext } from "@/contexts/BattleContext";
import { ICase } from "@/features/battles/types";
import { CaseCard } from "./components";
import { CasesHeader } from "./components/CaseHeader";

const Cases = () => {
  const { getCases } = useBattleContext();
  const [cases, setCases] = useState<ICase[]>([]);
  const [sortOption, setSortOption] = useState<string>("Latest");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCases = async () => {
      try {
        const fetchedCases = await getCases();
        setCases(fetchedCases);
      } catch (error) {
        console.error("Failed to load cases:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCases();
  }, [getCases]);

  const filteredAndSortedCases = useMemo(() => {
    return cases
      .filter((crate) => {
        // Name search
        const nameMatch = crate.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        // Price range filter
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

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div className="mt-8 w-[1144px]">
        {" "}
        {/* Fixed width container */}
        <CasesHeader
          onSortChange={setSortOption}
          onSearchChange={setSearchTerm}
          onPriceRangeChange={setPriceRange}
        />
        <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredAndSortedCases.map((case_, index) => (
            <motion.div
              key={case_.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <CaseCard case={case_} />
            </motion.div>
          ))}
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
