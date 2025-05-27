import Image from "next/image";

const BattlesGamecard = () => {
  const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/battle-card";

  return (
    <>
      <div className="group relative h-40 w-full overflow-hidden bg-gradient-to-b from-[#442D27] to-[#202430] transition-all duration-300 ease-in-out hover:brightness-110 max-xl:hidden md:h-48">
        <div className="absolute -bottom-1/2 left-0 size-56 rounded-full bg-[#FF6464] blur-[148px]"></div>
        <div className="absolute -bottom-36 -right-24 size-[300px] rounded-full bg-[#FFFFFF] blur-[154px]"></div>
        <div className="absolute -left-24 top-2 transition-all duration-300 ease-in-out group-hover:-translate-x-4 group-hover:-rotate-6 group-hover:scale-[0.9] group-hover:opacity-70">
          <Image
            src={`${CDN_URL}/left-case.webp`}
            alt="Cases Background"
            width={330}
            height={222}
            draggable={false}
            unoptimized
            priority
          />
        </div>
        <div className="absolute -right-36 -top-10 transition-all duration-300 ease-in-out group-hover:-translate-y-4 group-hover:rotate-6 group-hover:scale-110">
          <Image
            src={`${CDN_URL}/right-case.webp`}
            alt="Cases Background"
            width={481}
            height={271}
            draggable={false}
            unoptimized
            priority
          />
        </div>
      </div>
      <div className="h-40 w-full xl:hidden">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/landing/battles-alternative.webp`}
          alt="Case Bottom"
          fill
          className="size-full"
          draggable={false}
          unoptimized
          priority
        />
      </div>
    </>
  );
};

export default BattlesGamecard;
