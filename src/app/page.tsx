"use client";

import { useRouter, useSearchParams } from "next/navigation";

import Roulette from "@/app/roulette/page";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const { setAccessToken } = useAppContext();

  const searchParams = useSearchParams();

  const a_tok = searchParams.get("a_tok");
  const r_tok = searchParams.get("r_tok");

  if (a_tok && r_tok) {
    localStorage.setItem("a_token", a_tok);
    setAccessToken(a_tok);

    localStorage.setItem("r_token", r_tok);

    router.push("/");
  }

  return <Roulette />;
}
