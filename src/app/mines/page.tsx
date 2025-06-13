import MinesClient from "@/app/mines/game/mines-client";

export default function Mines() {
  return (
    <>
      <div className="bg-start absolute inset-0 -mt-[260px] md:bg-center" />

      <div className="main-padding relative z-10 flex size-full items-center justify-center">
        <MinesClient />
      </div>
    </>
  );
}
