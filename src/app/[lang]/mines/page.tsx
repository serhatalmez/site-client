import MinesClient from "@/app/[lang]/mines/game/mines-client";

export default function Mines() {
  return (
    <>
      {/* <div className="bg-start absolute inset-0 mt-[-260px] bg-[url('/assets/mines/mines-summer-background-1x.webp')] bg-cover bg-fixed opacity-20 [mask-image:linear-gradient(to_bottom,black_60%,transparent)] md:bg-center" /> */}

      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <MinesClient />
      </div>
    </>
  );
}
