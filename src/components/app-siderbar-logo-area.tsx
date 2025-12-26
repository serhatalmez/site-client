"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getClientLocale } from "@/utils/locale";
import { settings } from "@/utils/settings";
import { getTheme } from "@/utils/site-theme";

const LogoArea = ({ footer }: { footer?: boolean }) => {
  const router = useRouter();
  const locale = getClientLocale();
  const goToHome = () => {
    router.push("/");
  };

  return (
    <Link
      href="/"
      onClick={(e) => {
        e.preventDefault();
        goToHome();
      }}
      className="flex max-w-fit cursor-pointer flex-row items-center justify-center transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98]"
    >
      <Image
        src={
          getTheme() === "siteA"
            ? locale === "pt"
              ? "/shared/brazil-logo.webp"
              : settings.eventMode === "xmas"
                ? "/shared/xmas-logo.svg"
                : "/shared/logo.svg"
            : locale === "pt"
              ? "/shared/site-b/brazil-logo.webp"
              : settings.eventMode === "xmas"
                ? "/shared/site-b/xmas-logo.webp"
                : "/shared/site-b/logo.webp"
        }
        alt="CSGOLD"
        width={footer ? 220 : 166}
        height={footer ? 60 : 45}
        draggable={false}
        priority
      />
    </Link>
  );
};

export { LogoArea };

