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

  const theme = getTheme();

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
          locale === "pt"
            ? `/shared/${theme}/brazil-logo.webp`
            : settings.eventMode === "xmas"
              ? `/shared/${theme}/xmas-logo.webp`
              : `/shared/${theme}/logo.webp`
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

