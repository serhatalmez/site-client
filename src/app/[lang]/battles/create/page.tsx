import { CreateBattleCases } from "./components/create-battle-cases";
import { CreateBattleFooter } from "./components/create-battle-footer";
import { CreateBattleForm } from "./components/create-battle-form";
import { CreateBattleHeader } from "./components/create-battle-header";

export default function CreateBattlePage() {
  return (
    <div className="main-padding flex w-full flex-col items-center gap-6">
      <CreateBattleHeader />
      <CreateBattleForm />
      <CreateBattleCases />
      <CreateBattleFooter />
    </div>
  );
}
