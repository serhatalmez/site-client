"use client";

import { Suspense } from "react";

import Landing from "./landing/page";

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {/* <Roulette /> */}
      <Landing />
    </Suspense>
  );
}
