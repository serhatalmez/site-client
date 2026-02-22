"use client";

import {
  PRICE_RANGE_OPTIONS,
  RISK_OPTIONS,
  CASE_SORT_OPTIONS,
} from "@/features/battles/constants";

import { Searchbar } from "@/components/searchbar";
import { StaticOptionSelect } from "@/components/static-option-select";

const Header = () => {
  return (
    <div className="flex w-full flex-col items-center gap-4 lg:flex-row">
      <div className="relative w-full">
        <Searchbar type="text" variant={"secondary"} />
      </div>
      <div className="flex w-full gap-4 max-md:flex-col">
        <StaticOptionSelect
          options={PRICE_RANGE_OPTIONS}
          value="ALL"
          paramKey="price_range"
        />

        <StaticOptionSelect
          options={CASE_SORT_OPTIONS}
          value="PRICE_ASC"
          paramKey="sort"
        />

        <StaticOptionSelect
          options={RISK_OPTIONS}
          value="ALL"
          paramKey="risk"
        />
      </div>
    </div>
  );
};

export { Header };
