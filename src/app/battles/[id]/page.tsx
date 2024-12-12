import { BattleInfoModal } from "@/components/modals/battle-info";
import { getBattleWithId } from "@/features/battles/domain";

import { Battle } from "./components/battle-client";

export default async function BattlePage({
  params,
}: {
  params: { id: string };
}) {
  const battleId = params.id;

  const initalData = await getBattleWithId(battleId);

  if (!initalData.success || !initalData.data) {
    return null;
  }

  return (
    <>
      <Battle initialData={initalData} id={battleId} />
      <BattleInfoModal />
    </>
  );
}
