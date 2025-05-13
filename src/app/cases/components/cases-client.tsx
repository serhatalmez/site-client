"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

import { CreationCase } from "../../battles/create/components/creation-case";
import { CasesHeader } from "../components/case-header";

// Constants
const ANIMATION_CONFIG = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  duration: 0.1,
  delayPerItem: 0.05,
};

// Helper functions
const parsePriceRange = (range: string): [number, number] => {
  if (range === "All") return [0, Infinity];

  const [min, max] = range
    .split("-")
    .map((str) => parseFloat(str.replace(/[^0-9.]/g, "")));
  return [min || 0, max || Infinity];
};

const applySortOption = (
  a: CaseWithSkinsInterface,
  b: CaseWithSkinsInterface,
  sortOption: string,
): number => {
  switch (sortOption) {
    case "Price Descending":
      return b.price - a.price;
    case "Price Ascending":
      return a.price - b.price;
    default:
      return 0;
  }
};

// Memoized components
const EmptyState = () => (
  <div className="mt-8 text-center text-xl text-foreground">
    No cases found matching your criteria.
  </div>
);

const CasesGrid = ({
  cases,
  sortOption,
}: {
  cases: CaseWithSkinsInterface[];
  sortOption: string;
}) => {
  const router = useRouter();

  return (
    <div className="grid w-full grid-cols-cases-page gap-4 max-md:grid-cols-2">
      {cases.map((caseItem, index) => (
        <motion.div
          key={`${caseItem.id}-${sortOption}-${index}`}
          initial={ANIMATION_CONFIG.initial}
          animate={ANIMATION_CONFIG.animate}
          transition={{
            duration: ANIMATION_CONFIG.duration,
            delay: index * ANIMATION_CONFIG.delayPerItem,
          }}
          onClick={(e) => {
            const safeCaseName = encodeURIComponent(
              caseItem.name.toLowerCase(),
            );
            router.push(`/cases/${safeCaseName}`);
            e.stopPropagation();
          }}
        >
          <CreationCase content={caseItem} haveAmount={false} />
        </motion.div>
      ))}
    </div>
  );
};

const CasesClient = () => {
  // State
  const [sortOption, setSortOption] = useState<string>("Price Ascending");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("All");
  const [selectedTag, setSelectedTag] = useState("");
  // Query
  const { data: casesData, isLoading } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  // Filtered and sorted cases
  const filteredAndSortedCases = useMemo(() => {
    const cases = casesData?.data || [];
    const searchTermLower = searchTerm.toLowerCase();
    const [minPrice, maxPrice] = parsePriceRange(priceRange);

    return cases
      .filter((crate) => {
        const nameMatch = crate.name.toLowerCase().includes(searchTermLower);
        const tagMatch = selectedTag
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            crate.tags.includes(selectedTag as any)
          : true;
        if (priceRange === "All") return nameMatch && tagMatch;
        return (
          nameMatch &&
          tagMatch &&
          crate.price >= minPrice &&
          crate.price <= maxPrice
        );
      })
      .sort((a, b) => applySortOption(a, b, sortOption));
  }, [casesData?.data, searchTerm, priceRange, selectedTag, sortOption]);

  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        <CasesHeader
          selectedTag={selectedTag}
          onSortChange={setSortOption}
          onSearchChange={setSearchTerm}
          onPriceRangeChange={setPriceRange}
          onTagChange={setSelectedTag}
        />

        <div className="mt-6 w-full">
          <LoadingWrapper loading={isLoading}>
            {filteredAndSortedCases.length > 0 ? (
              <CasesGrid
                cases={filteredAndSortedCases}
                sortOption={sortOption}
              />
            ) : (
              <EmptyState />
            )}
          </LoadingWrapper>
        </div>
      </div>
    </div>
  );
};

export default CasesClient;
