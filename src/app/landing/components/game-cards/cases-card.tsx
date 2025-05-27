import Image from "next/image";

const CasesGamecard = () => {
  return (
    <div className="group relative h-40 w-full overflow-hidden bg-white md:h-48">
      <div className="absolute inset-0">
        <Image
          src={`/assets/background.webp`}
          alt="Cases Background"
          fill
          className="object-cover"
          draggable={false}
          unoptimized
          priority
        />
      </div>
      <div className="absolute top-[32px] z-30 flex w-full scale-100 flex-col items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
        <Image
          src={`/assets/case_lid.webp`}
          alt="Case Lid"
          width={281}
          height={117}
          className="object-contain"
          draggable={false}
          unoptimized
          priority
        />
      </div>

      {/* Wrapper for Karambit and M9 */}
      <div className="absolute left-1/2 top-[55px] z-30 flex size-[200px] -translate-x-1/2 items-center justify-center">
        <div className="relative size-full">
          <div className="absolute left-[-150px] top-0 z-30 rotate-[33deg] scale-[.62] transition-transform duration-300 group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:rotate-[25deg] group-hover:scale-[0.7]">
            <Image
              src={`/assets/karambit.webp`}
              alt="Karambit Knife"
              width={319}
              height={239}
              className="object-contain"
              draggable={false}
              unoptimized
              priority
            />
          </div>
          <div className="absolute bottom-[10px] right-[-130px] z-30 rotate-90 scale-[.55] transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-6 group-hover:rotate-[100deg] group-hover:scale-[0.72]">
            <Image
              src={`/assets/m9.webp`}
              alt="M9 Knife"
              width={319}
              height={239}
              className="object-contain"
              draggable={false}
              unoptimized
              priority
            />
          </div>
        </div>
      </div>

      <div className="group-hover:scale-1 absolute left-1/2 top-[75px] z-30 -translate-x-1/2 rotate-[50deg] scale-100 transition-transform duration-300 group-hover:-translate-y-5 group-hover:rotate-[55deg]">
        <Image
          src={`/assets/classic.webp`}
          alt="Classic Knife"
          width={319}
          height={239}
          className="object-contain"
          draggable={false}
          unoptimized
          priority
        />
      </div>
      <div className="absolute left-1/2 top-[32px] z-50 flex w-full -translate-x-1/2 scale-100 flex-col items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <Image
          src={`/assets/case_main.webp`}
          alt="Case Main"
          width={281}
          height={94}
          className="object-contain"
          draggable={false}
          unoptimized
          priority
        />
      </div>
    </div>
  );
};

export default CasesGamecard;
