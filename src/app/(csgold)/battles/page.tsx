import type { Metadata } from "next";

import { BattlesClient } from "./components/battles-client";


export default async function BattlesPage() {
  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        <BattlesClient />
      </div>
    </div>
  );
}
