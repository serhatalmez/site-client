"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { useAppContext } from "@/contexts/AppContext/AppContext";

import Roulette from "@/app/roulette/page";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Roulette />
      </Suspense>
    </>
  );
}
