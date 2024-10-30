import Image from "next/image";
import { useRouter } from "next/navigation";

const LogoArea = () => {
  const router = useRouter();

  const goToHome = () => {
    router.push("/");
  };

  return (
    <div
      className="flex flex-row justify-center items-center"
      onClick={goToHome}
    >
      <Image
        src="/assets/v2/logo.svg"
        alt="CSGOLD.bet"
        width={210}
        height={60}
      />
    </div>
  );
};

export { LogoArea };
