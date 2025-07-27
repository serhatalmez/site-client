import { getBattleWithId } from "@/features/battles/domain";

import BattleClient from "./components/battle-client";
import BattleNotFound from "./components/battle-not-found";

export default async function BattlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const battleId = (await params).id;
  const initialData = await getBattleWithId(battleId);

  if (!initialData.success || !initialData.data) {
    return <BattleNotFound id={battleId} />;
  }

  return (
    <div className="main-padding relative w-full">
      <BattleClient initialData={initialData.data} id={battleId} />
    </div>
  );
}

export const dynamic = "force-dynamic";
