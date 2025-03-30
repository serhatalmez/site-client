import { Screen } from "@/app/plinko/components/screen";

import PlinkoHeader from "./plinko-header";

const Game = () => {
  return (
    <div className="main-padding flex w-full flex-col gap-4">
      <PlinkoHeader />

      <Screen />
    </div>
  );
};

export { Game };
