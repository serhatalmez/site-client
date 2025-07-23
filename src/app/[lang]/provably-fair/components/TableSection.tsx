import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { DataTable } from "@/components/ui/table/data-table";

import type { IProvablyFair } from "../types/provably";

interface TableSectionProps {
  data: IProvablyFair[];
  columns: ColumnDef<IProvablyFair>[];
  pageSize: number;
  isLoading: boolean;
  totalItems: number;
  currentPage: number;
  onCurrentPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSortingChange: (sorting: SortingState) => void;
  sortFields: SortingState;
  pageSizeOptions: number[];
}

const TableSection = React.memo(
  ({
    data,
    columns,
    pageSize,
    isLoading,
    totalItems,
    currentPage,
    onCurrentPageChange,
    onPageSizeChange,
    onSortingChange,
    sortFields,
    pageSizeOptions,
  }: TableSectionProps) => {
    return (
      <DataTable
        data={data ?? []}
        columns={columns}
        pageSize={pageSize}
        isLoading={isLoading}
        pageSizeOptions={pageSizeOptions}
        totalItems={totalItems ?? 0}
        currentPage={currentPage}
        onCurrentPageChange={onCurrentPageChange}
        onPageSizeChange={onPageSizeChange}
        onSortingChange={onSortingChange}
        sortFields={sortFields}
      />
    );
  },
);

TableSection.displayName = "TableSection";

export default TableSection;
