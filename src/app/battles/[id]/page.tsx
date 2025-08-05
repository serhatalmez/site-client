import BattleClient from "./components/battle-client";

export default function BattlePage() {
  return (
    <div className="main-padding relative w-full">
      <BattleClient />
    </div>
  );
}

export const dynamic = "force-dynamic";
