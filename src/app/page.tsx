"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { useAppContext } from "@/contexts/AppContext/AppContext";

import Roulette from "@/app/roulette/page";
import { Suspense } from "react";

const CheckAuth = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { setAccessToken } = useAppContext();

  const searchParams = useSearchParams();

  const a_tok = searchParams.get("a_tok");
  const r_tok = searchParams.get("r_tok");

  if (a_tok && r_tok) {
    localStorage.setItem("a_token", a_tok);
    localStorage.setItem("r_token", r_tok);
    setAccessToken(a_tok);

    router.replace("/");
  }

  return children;
};

export default function Home() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <CheckAuth>
          <Roulette />
        </CheckAuth>
      </Suspense>
    </>
  );
}
