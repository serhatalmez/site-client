"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const LogoArea = () => {
  const router = useRouter();

  const goToHome = () => {
    router.push("/");
  };

  return (
    <div
      className="flex cursor-pointer flex-row items-center justify-center transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98]"
      onClick={goToHome}
    >
      <Image
        src={"/shared/logo.svg"}
        alt="CSGOLD.bet"
        width={166}
        height={42}
        priority
      />
    </div>
  );
};

export { LogoArea };
