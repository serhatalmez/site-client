"use client";

import { GameType } from "@/features/site/types";

import CaseContains from "./components/case-contains";
import GameHeader from "@/components/game-header";
import { getCaseBySlug } from "@/features/battles/domain";
import { SpinnerWithControls } from "./components/spinner-with-controls";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function CasesPage() {
  const { slug } = useParams<{ slug: string }>();

  const caseData = useQuery({
    queryKey: ["caseData", slug],
    queryFn: () => getCaseBySlug(slug),
    enabled: !!slug,
  }).data?.data;

  if (!caseData) return null;

  return (
    <div className="flex w-full flex-col items-center gap-6 text-white">
      <GameHeader game={GameType.CASES} />
      <SpinnerWithControls caseData={caseData} />
      {caseData && (
        <CaseContains skins={caseData.skins} casePrice={caseData.price} />
      )}
    </div>
  );
}
