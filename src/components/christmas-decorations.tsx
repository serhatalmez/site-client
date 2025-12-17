import Image from "next/image";

const ChristmasDecorations = () => {
  return (
    <>
      <div className="absolute left-0 top-0 -z-0 h-[50vh] w-full overflow-hidden">
        <Image
          src="https://cdn.csgold.bet/assets/v2/advent-2025/bg.webp"
          alt="Advent Calendar Background"
          fill
          className="object-cover opacity-30 mix-blend-lighten"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.25), rgba(255,255,255,0))",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.5), rgba(255,255,255,0))",
          }}
        />

        <Image
          src="https://cdn.csgold.bet/assets/v2/advent-2025/snow_dark.webp"
          alt="Advent Calendar Background Dark"
          fill
          className="-mt-12 object-cover object-top opacity-60 mix-blend-lighten"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.25), rgba(255,255,255,0))",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.5), rgba(255,255,255,0))",
          }}
        />

        <div className="absolute -left-16 -top-0 h-[20vh] w-[30%] -rotate-2">
          <Image
            src="https://cdn.csgold.bet/assets/v2/advent-2025/lights-2.webp"
            alt="Advent Calendar Lights 1"
            fill
            className="scale-[1.2] object-contain"
          />
        </div>

        <div className="absolute -right-16 -top-0 h-[20vh] w-[30%] rotate-2">
          <Image
            src="https://cdn.csgold.bet/assets/v2/advent-2025/lights-1.webp"
            alt="Advent Calendar Lights 1"
            fill
            className="scale-[1.2] object-contain"
          />
        </div>

        <div className="absolute -left-48 top-[24vh] h-[20vh] w-[50vh] rotate-12">
          <Image
            src="https://cdn.csgold.bet/assets/v2/advent-2025/santa.webp"
            alt="Advent Santa"
            fill
            className="scale-[1.2] object-contain"
          />
        </div>
      </div>
    </>
  );
};

export default ChristmasDecorations;
