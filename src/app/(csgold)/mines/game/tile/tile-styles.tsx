const iconMap: { [key: string]: React.ReactElement } = {
  logo: (
    <img
      src="/icons/logo-simple.svg"
      className="size-full object-contain text-white opacity-70 mix-blend-overlay 2xl:size-[60px]"
      draggable={false}
    />
  ),
  fish: (
    <img
      src="/icons/logo-simple.svg"
      className="size-full object-contain 2xl:size-[60px] mix-blend-overlay opacity-70"
      draggable={false}
    />
  ),
  crab: (
    <img
      src="/assets/mines/images/crab.webp"
      className="size-full object-contain 2xl:size-[60px]"
      draggable={false}
    />
  ),
};

const innerStyleMap: { [key: string]: string } = {
  logo: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#4C5364_0%,#313643_100%)] shadow-[inset_0px_4px_4px_rgba(255,255,255,0.25)]",
  fish: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#428D3D_0%,#71E42A_100%)] shadow-[0px_5px_0px_#2B770A,inset_0px_4px_4px_rgba(255,255,255,0.25)]",
  crab: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#F7685B_0%,#9B3C3C_100%)] shadow-[0px_5px_0px_#7E2F2F,inset_0px_4px_4px_rgba(117,186,255,0.25)]",
};

const edgeStyleMap: { [key: string]: string } = {
  logo: "bg-[#313643]",
  fish: "bg-[#2C3A5E]",
  crab: "bg-[#7E2F2F]",
};

export { edgeStyleMap, iconMap, innerStyleMap };
