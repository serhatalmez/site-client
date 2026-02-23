import Logo from "@/icons/logo.svg";

const iconMap: { [key: string]: React.ReactElement } = {
  logo: <div className="size-[82px]"></div>,
  fish: (
    <Logo
      className="size-[82px] object-contain text-light-1 drop-shadow-[0px_0px_4px_rgba(46,255,135,0.50)]"
      draggable={false}
    />
  ),
  crab: (
    <Logo
      className="size-[82px] object-contain text-light-1"
      draggable={false}
    />
  ),
};

const edgeStyleMap: { [key: string]: string } = {
  logo: "bg-[#313643]",
  fish: "bg-[#2C3A5E]",
  crab: "bg-[#7E2F2F]",
};

export { edgeStyleMap, iconMap };
