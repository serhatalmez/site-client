import UpgraderClient from "@/app/upgrader/game/upgrader-client";

export default function Upgrader() {
  return (
    <>
      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <UpgraderClient />
      </div>
    </>
  );
}
