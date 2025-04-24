import { getBattleWithId } from "@/features/battles/domain";

import { Battle } from "./components/battle-client";
import BattleNotFound from "./components/battle-not-found";

export default async function BattlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const battleId = (await params).id;
  const initialData = await getBattleWithId(battleId);

  if (!initialData.success || !initialData.data) {
    return <BattleNotFound />;
  }

  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        <Battle initialData={initialData} id={battleId} />
      </div>
    </div>
  );
}
