import Image from "next/image";
import { useRouter } from "next/navigation";

import { settings } from "@/utils/settings";

const LogoArea = () => {
  const router = useRouter();

  const goToHome = () => {
    router.push("/");
  };

  return (
    <div
      className="flex cursor-pointer flex-row items-center justify-center"
      onClick={goToHome}
    >
      <Image
        src={
          settings.eventMode !== "xmas"
            ? "https://cdn.csgold.bet/assets/v2/logo.svg"
            : "https://cdn.csgold.bet/assets/v2/xmas/xmas-logo-v2.svg"
        }
        alt="CSGOLD.bet"
        width={164}
        height={32}
        priority
      />
    </div>
  );
};

export { LogoArea };
