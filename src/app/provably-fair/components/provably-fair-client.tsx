"use client";

import type { ColumnDef } from "@tanstack/react-table";
import React, { useEffect, useState } from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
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

const ProvablyFairClient: React.FC = () => {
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
    <div className="relative flex w-full justify-center">
      <div className="main-padding flex w-full flex-col gap-2 text-white lg:gap-4">
        <div className="flex items-center gap-2 text-white">
          <span className="text-xl text-gold-main">
            <Icons.ProbFair />
          </span>
          <span className="text-lg">Provably Fair</span>
        </div>
        <div className="h-px w-full bg-gray-secondary" />
        <div className="relative grid w-full grid-flow-row grid-cols-3 gap-2 rounded-md border border-gray-secondary bg-dark-secondary text-white lg:flex lg:w-fit lg:gap-2 lg:p-1">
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
        <div className="flex w-full flex-col gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-6">
          <div className="flex min-h-[70vh] flex-col gap-4 lg:flex-row">
            <div
              className="h-1/2 w-full text-white/50 lg:h-full lg:w-1/2"
              dangerouslySetInnerHTML={createMarkup(
                currentVerifier.description,
              )}
            />
            <div
              className="iframe-container h-1/2 w-full lg:h-[70vh] lg:w-1/2"
              dangerouslySetInnerHTML={createMarkup(currentVerifier.iframe)}
            />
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
        <div className="flex min-h-[50vh] w-full flex-col gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-6 lg:flex-row"></div>
      </div>
    </div>
  );
};

export default ProvablyFairClient;
export type { IProvablyFair };
