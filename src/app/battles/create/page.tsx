import { CreateBattleCases } from "./components/create-battle-cases";
import { CreateBattleForm } from "./components/create-battle-form";
import { CreateBattleHeader } from "./components/create-battle-header";

export default function CreateBattlePage() {
  return (
    <div className="main-padding mt-8 flex w-full flex-col items-center max-md:mt-2">
      <CreateBattleHeader />
      <CreateBattleForm />
      <CreateBattleCases />
    </div>
  );
}
export { CreateBattlePage };
