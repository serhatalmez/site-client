"use client";

import { i18n } from "@lingui/core";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps {
  titles?: string[];
  data?: Record<string, unknown>[];
  page?: number;
  itemsPerPage?: number;
  useSearch?: boolean;
  isLoading?: boolean;
  onPaginate?: (page: number) => void;
}

export default function DataTable({
  titles = [],
  data = [],
  page = 1,
  itemsPerPage = 5,
  useSearch = false,
  isLoading = false,
  onPaginate,
}: DataTableProps) {
  const [currentPage, setCurrentPage] = useState(page);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  useEffect(() => {
    if (onPaginate) {
      onPaginate(currentPage);
    }
  }, [currentPage, onPaginate]);

  if (!Array.isArray(data) || data.length === 0) {
    return <div className="p-4 text-center">No data available</div>;
  }

  if (isLoading) {
    return (
      <div className="p-4 text-center">
        <div className="table-loader" />
      </div>
    );
  }

  const filteredData = data.filter((item: Record<string, unknown>) =>
    Object.values(item as Record<string, unknown>).some(
      (value) =>
        typeof value === "string" &&
        value.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  const goToPreviousPage = () => {
    setCurrentPage((page) => Math.max(page - 1, 1));
  };

  const goToNextPage = () => {
    setCurrentPage((page) => Math.min(page + 1, totalPages));
  };

  return (
    <div className="w-full grow text-white">
      {useSearch && (
        <div className="flex items-center space-x-2">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <Input
            id="search"
            placeholder={i18n._({
              id: "data.search.placeholder",
              message: "Search...",
            })}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Button size="icon">
            <Search className="size-4" />
            <span className="sr-only">Search</span>
          </Button>
        </div>
      )}
      <div className="flex size-full flex-col justify-between rounded-md border border-dark-1 bg-dark-2">
        <Table>
          <TableHeader>
            <TableRow>
              {titles.map((title, index) => (
                <TableHead key={index} className="font-bold">
                  {title}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentData.map((row: Record<string, unknown>, rowIndex) => (
              <TableRow key={rowIndex}>
                {titles.map((title, cellIndex) => {
                  const value =
                    row[title.toLowerCase().replace(/\s+/g, "_")] || "";

                  return (
                    <TableCell key={cellIndex}>
                      {typeof value === "function" ? value() : value}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="border-gray-b flex items-center justify-between border-t p-4">
          <div className="text-sm text-gray-500">
            Showing {startIndex + 1} to{" "}
            {Math.min(endIndex, filteredData.length)} of {filteredData.length}{" "}
            results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="mr-1 size-4" />
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
