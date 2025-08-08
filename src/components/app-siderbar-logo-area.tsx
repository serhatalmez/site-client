"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const LogoArea = ({ footer }: { footer?: boolean }) => {
  const router = useRouter();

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
      className="flex cursor-pointer flex-row items-center justify-center transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98]"
    >
      <Image
        src={"/shared/logo-summer.webp"}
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
