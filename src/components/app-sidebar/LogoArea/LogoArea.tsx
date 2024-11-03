import Image from "next/image";
import { useRouter } from "next/navigation";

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
        src="/assets/v2/logo.svg"
        alt="CSGOLD.bet"
        width={190}
        height={40}
      />
    </div>
  );
};

export { LogoArea };
