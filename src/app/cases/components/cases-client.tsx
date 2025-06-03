"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

import { CreationCase } from "../../battles/create/components/creation-case";
import { CasesHeader } from "../components/case-header";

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

const CaseLoadingSkeleton = ({ index }: { index: number }) => (
  <div
    className="z-5 relative flex h-[250px] w-full cursor-pointer flex-col items-center justify-between gap-2 rounded border border-[#202430] pb-3"
    style={{
      background: `radial-gradient(73% 54.75% at 4.67% 0%, #2B2F3E 0%, #191B22 100%)`,
      animation: "fadeInUp 0.4s ease-out forwards",
      animationDelay: `${index * 24}ms`,
      opacity: 0,
    }}
  >
    <div className="relative flex size-full flex-col items-center">
      <div className="absolute left-2 top-2">
        <div className="h-5 w-12 animate-pulse rounded bg-dark-1" />
      </div>

      <div className="absolute right-2 top-2 z-10">
        <div className="size-5 animate-pulse rounded-full bg-dark-1" />
      </div>

      <div className="relative flex size-full items-center justify-center">
        <div className="flex items-center justify-center"></div>
      </div>

      <div className="flex w-full flex-col items-center justify-center px-3 text-sm">
        <div className="mb-2 h-4 w-24 animate-pulse rounded bg-dark-1" />

        <div className="flex h-10 items-center justify-center gap-2">
          <div className="size-4 animate-pulse rounded-full bg-dark-1" />
          <div className="h-4 w-16 animate-pulse rounded bg-dark-1" />
        </div>
      </div>
    </div>
  </div>
);

const EmptyState = () => (
  <div className="flex size-full items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="text-lg text-light-3">No cases found</div>
      <div className="text-sm text-light-2">Try adjusting your filters</div>
    </div>
  </div>
);

const LoadingGrid = ({ count = 12 }: { count?: number }) => (
  <>
    <style>{`
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      @keyframes fadeInUp {
        0% {
          opacity: 0;
          transform: translateY(20px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `}</style>

    <div className="grid w-full grid-cols-cases-page gap-4 max-md:grid-cols-2">
      {Array.from({ length: count }, (_, index) => (
        <CaseLoadingSkeleton key={`loading-${index}`} index={index} />
      ))}
    </div>
  </>
);

const fadeInUpKeyframes = `
  @keyframes fadeInUp {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const CasesGrid = ({
  cases,
  sortOption,
}: {
  cases: CaseWithSkinsInterface[];
  sortOption: string;
}) => {
  const router = useRouter();

  return (
    <>
      <style>{fadeInUpKeyframes}</style>

      <div className="grid w-full grid-cols-cases-page gap-4 max-md:grid-cols-2">
        {cases.map((caseItem, index) => {
          const safeCaseName = encodeURIComponent(caseItem.name.toLowerCase());
          const href = `/cases/${safeCaseName}`;

          return (
            <Link
              href={href}
              key={`${caseItem.id}-${sortOption}-${index}`}
              style={{
                animation: "fadeInUp 0.4s ease-out forwards",
                animationDelay: `${index * 24}ms`,
                opacity: 0,
                display: "block",
              }}
            >
              <CreationCase content={caseItem} haveAmount={false} />
            </Link>
          );
        })}
      </div>
    </>
  );
};

const CasesClient = () => {
  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );
  const [sortOption, setSortOption] = useState<string>(
    me ? "Price Ascending" : "Price Descending",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("All");
  const [selectedTag, setSelectedTag] = useState("");

  const { data: casesData, isLoading } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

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
          {isLoading ? (
            <LoadingGrid count={12} />
          ) : filteredAndSortedCases.length > 0 ? (
            <CasesGrid cases={filteredAndSortedCases} sortOption={sortOption} />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
};

export default CasesClient;
