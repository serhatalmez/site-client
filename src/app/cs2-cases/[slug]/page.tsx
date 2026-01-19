import { GameType } from "@/features/site/types";

import CaseContains from "./components/case-contains";
import GameHeader from "@/components/game-header";
import { getCaseBySlug } from "@/features/battles/domain";
import { SpinnerWithControls } from "./components/spinner-with-controls";

export default async function CasesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const caseData = (await getCaseBySlug(slug)).data || null;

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
