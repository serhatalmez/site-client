"use client";
import { Trans } from "@lingui/react/macro";
import {
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import type {
  ColumnDef,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Loader } from "@/components/loader";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
  pageSizeOptions?: number[];
  currentPage: number;
  pageSize: number;
  isLoading?: boolean;
  onCurrentPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSortingChange: (sortFields: SortingState) => void;
  sortFields?: SortingState;
  headerClassName?: string;
  headClassName?: string;
  cellClassName?: string;
  onClick?: (row: TData) => void; // Add onClick prop
}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalItems,
  pageSizeOptions = [10, 20, 30, 40, 50],
  currentPage,
  pageSize,
  onCurrentPageChange,
  onPageSizeChange,
  onSortingChange,
  isLoading = false,
  sortFields = [], // Default value for sortFields
  headerClassName,
  headClassName,
  cellClassName,
  onClick, // Add onClick to props
}: DataTableProps<TData, TValue>) {
  const setPageSize = onPageSizeChange;
  const setCurrentPage = onCurrentPageChange;

  const paginationState = {
    pageIndex: currentPage - 1, // zero-based index for React Table
    pageSize: pageSize,
  };

  const pageCount = Math.ceil(totalItems / pageSize);

  const handlePaginationChange = (
    updaterOrValue:
      | PaginationState
      | ((old: PaginationState) => PaginationState),
  ) => {
    const pagination =
      typeof updaterOrValue === "function"
        ? updaterOrValue(paginationState)
        : updaterOrValue;

    setCurrentPage(pagination.pageIndex + 1); // converting zero-based index to one-based
    setPageSize(pagination.pageSize);
  };

  const handleSortingChange = (
    updaterOrValue: SortingState | ((old: SortingState) => SortingState),
  ) => {
    const newSortingState =
      typeof updaterOrValue === "function"
        ? updaterOrValue(sortFields)
        : updaterOrValue;

    onSortingChange(newSortingState);
  };

  const table = useReactTable({
    data,
    columns,
    pageCount: pageCount,
    state: {
      pagination: paginationState,
      sorting: sortFields, // Add sorting state
    },
    onPaginationChange: handlePaginationChange,
    onSortingChange: handleSortingChange, // Add sorting change handler
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualSorting: true, // Enable manual sorting
  });

  const handleClick = (row: TData) => {
    if (onClick) {
      onClick(row);
    }
  };

  return (
    <div className="w-full space-y-4 text-light-4">
      <ScrollArea className="h-auto min-h-64">
        <Table className="relative">
          <TableHeader className={headerClassName}>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={headClassName}>
                    {header.isPlaceholder ? null : (
                      <div
                        {...{
                          className: header.column.getCanSort()
                            ? "cursor-pointer select-none"
                            : "",
                          onClick: header.column.getToggleSortingHandler(),
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {{
                          asc: " ↑",
                          desc: " ↓",
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="cursor-pointer"
                  onClick={() => handleClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cellClassName}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow onClick={() => handleClick(data[0])}>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center! text-white"
                >
                  {isLoading ? (
                    <Loader />
                  ) : (
                    <Trans id="table.data.noData">No data found</Trans>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="flex flex-col items-center justify-end gap-2 rounded-sm sm:flex-row">
        <div className="flex w-full items-center justify-between">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 lg:gap-4">
            <div className="flex items-center space-x-2">
              <Select
                value={`${paginationState.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value));
                }}
              >
                <SelectTrigger className="h-8 w-[80px]" variant="secondary">
                  <SelectValue
                    placeholder={paginationState.pageSize}
                    className="text-sm"
                  />
                </SelectTrigger>
                <SelectContent side="top">
                  {pageSizeOptions.map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 text-xs font-semibold text-light-3">
              {totalItems > 0 ? (
                <>
                  <Trans id="table.showing">
                    {paginationState.pageIndex * paginationState.pageSize + 1}{" "}
                    to{" "}
                    {Math.min(
                      (paginationState.pageIndex + 1) *
                        paginationState.pageSize,
                      totalItems,
                    )}{" "}
                    of {totalItems}
                  </Trans>
                </>
              ) : (
                <Trans id="table.noData">0 of 0</Trans>
              )}
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-between gap-2 sm:justify-end">
          <div className="flex w-[150px] items-center justify-center text-sm font-medium">
            {totalItems > 0 ? (
              <>
                <Trans id="table.pageCount">
                  Page {paginationState.pageIndex + 1} of {table.getPageCount()}
                </Trans>
              </>
            ) : (
              <Trans id="table.noPages">No pages</Trans>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              aria-label="Go to first page"
              variant="secondary"
              className="hidden size-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <DoubleArrowLeftIcon className="size-4" aria-hidden="true" />
            </Button>
            <Button
              aria-label="Go to previous page"
              variant="secondary"
              className="size-8 p-0"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeftIcon className="size-4" aria-hidden="true" />
            </Button>
            <Button
              aria-label="Go to next page"
              variant="secondary"
              className="size-8 p-0"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRightIcon className="size-4" aria-hidden="true" />
            </Button>
            <Button
              aria-label="Go to last page"
              variant="secondary"
              className="hidden size-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <DoubleArrowRightIcon className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
