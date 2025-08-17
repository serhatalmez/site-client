"use client";

import { i18n } from "@lingui/core";

import { Input } from "@/components/ui/input";

interface DataTableSearchProps {
  searchKey: string;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  setPage: (value: number) => void;
}

export function DataTableSearch({
  searchKey,
  searchQuery,
  setSearchQuery,
  setPage,
}: DataTableSearchProps) {
  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setPage(1); // Reset page to 1 when search changes
  };

  return (
    <Input
      placeholder={i18n._({
        id: "data.table.search.placeholder",
        message: "Search {key}...",
        values: { key: searchKey },
      })}
      value={searchQuery ?? ""}
      onChange={(e) => handleSearch(e.target.value)}
      className={"w-full md:max-w-sm"}
    />
  );
}
