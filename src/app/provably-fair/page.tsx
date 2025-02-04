"use client";

import type { ColumnDef } from "@tanstack/react-table";
import React, { useEffect, useState } from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { getRouletteHistory } from "@/features/roulette/domains";

interface IProvablyFair {
  id: string;
  serverSeed: string;
  clientSeed: string;
  eosBlockId: string;
  createdAt: string;
  total: number;
  nonce?: number;
}

const columns: ColumnDef<IProvablyFair>[] = [
  {
    cell: ({ row }) => <span>{row.original.createdAt}</span>,
    header: "Date",
  },
  {
    cell: ({ row }) => <span>{row.original.serverSeed}</span>,
    header: "Server Seed",
  },
  {
    cell: ({ row }) => <span>{row.original.clientSeed}</span>,
    header: "Client Seed",
  },
  {
    cell: ({ row }) => <span>{row.original.eosBlockId}</span>,
    header: "EOS Block ID",
  },
];

const ProbablyFair: React.FC = () => {
  const [currentVerifierIndex, setCurrentVerifierIndex] = useState(0);
  const [data, setData] = useState<IProvablyFair[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const createMarkup = (html: string) => {
    return { __html: html };
  };

  useEffect(() => {
    if (verifiers) {
      setLoading(true);

      const fetchData = async () => {
        const response = await getRouletteHistory(page, pageSize);
        setData(response.data.rounds);
        setTotalItems(response.data.total);
        setLoading(false);
      };

      fetchData();
    }
  }, [currentVerifierIndex, page, pageSize]);

  const currentVerifier = verifiers[currentVerifierIndex];

  return (
    <div className="main-padding flex w-full flex-col gap-6">
      <div className="flex items-center text-white">
        <span className="text-2xl font-bold">Provably Fair</span>
      </div>
      <div className="relative grid w-full grid-flow-row grid-cols-3 gap-3 rounded bg-dark-secondary text-white shadow-dark-secondary-box lg:flex lg:w-fit lg:gap-2 lg:p-1">
        {verifiers.map((verifier, index) => (
          <Button
            variant={currentVerifierIndex === index ? "default" : "ghost"}
            size={"sm"}
            key={index}
            onClick={() => setCurrentVerifierIndex(index)}
          >
            {verifier.title}
          </Button>
        ))}
      </div>
      <div className="flex w-full flex-col gap-4 rounded bg-dark-secondary p-6 shadow-dark-secondary-box">
        <div className="flex min-h-[70vh] flex-col gap-4 lg:flex-row">
          <div
            className="h-1/2 w-full text-foreground lg:h-full lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.description)}
          />
          <div
            className="iframe-container h-1/2 w-full lg:h-[70vh] lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.iframe)}
          />
        </div>
      </div>

      <DataTable
        data={data}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={totalItems}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
        onSortingChange={() => {}}
      />
    </div>
  );
};

export default ProbablyFair;
export type { IProvablyFair };
