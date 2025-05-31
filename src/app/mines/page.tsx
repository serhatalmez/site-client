import MinesClient from "@/app/mines/game/mines-client";

export default function Mines() {
    return (
      <>
        <div className="absolute inset-0 -mt-[260px] bg-[url('/mines/mines-summer-background-1x.webp')] bg-cover bg-start md:bg-center bg-fixed opacity-20 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
  
        <div className="relative main-padding z-10 flex items-center justify-center w-full h-full">
          <MinesClient />
        </div>
      </>
    );
  }
  