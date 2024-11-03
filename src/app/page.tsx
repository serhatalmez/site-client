"use client";

import { Suspense } from "react";

import Roulette from "@/app/roulette/page";

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Roulette />
    </Suspense>
  );
}
