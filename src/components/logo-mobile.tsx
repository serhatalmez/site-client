import { settings } from "@/utils/settings";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LogoAreaMobile() {
  const router = useRouter();

  const goToHome = () => {
    router.push("/");
  };

  const theme = settings.siteTheme;

  return (
    <Link
      href="/"
      onClick={(e) => {
        e.preventDefault();
        goToHome();
      }}
      className="flex cursor-pointer flex-row items-center justify-center transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98]"
    >
      <Image
        src={`/shared/${theme}/logo-mobile.webp`}
        alt="CSGODIAMONDS"
        width={48}
        height={48}
        draggable={false}
        priority
      />
    </Link>
  );
}
