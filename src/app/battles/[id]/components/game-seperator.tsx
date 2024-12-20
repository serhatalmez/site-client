import Image from "next/image";

const SpinnerSeparator: React.FC<{ slots: number; mode: string }> = ({
  slots,
  mode,
}) => (
  <Image
    src={`https://cdn.csgold.bet/assets/img/games/battles/spinner-seperator-${slots}${
      mode !== "NORMAL" ? `-${mode.toLowerCase()}` : ""
    }.png`}
    alt="Separator"
    className="pointer-events-none absolute z-[15] w-[327px] max-md:hidden"
    width={327}
    height={327}
  />
);

export { SpinnerSeparator };
