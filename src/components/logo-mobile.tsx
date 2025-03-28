import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LogoAreaMobile() {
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
        src={`/shared/logo-mobile.svg`}
        alt="CSGOLD.bet"
        width={48}
        height={48}
        unoptimized
      />
    </div>
  );
}
