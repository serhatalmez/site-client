import BattleClient from "./components/battle-client";

export default function BattlePage() {
  return (
    <div className="relative w-full">
      <BattleClient />
    </div>
  );
}

export const dynamic = "force-dynamic";
