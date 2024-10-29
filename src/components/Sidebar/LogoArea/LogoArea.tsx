import Image from "next/image";
import { useRouter } from "next/navigation";

import "@/components/Sidebar/LogoArea/LogoArea.scss";

const LogoArea = () => {
  const router = useRouter();

  const goToHome = () => {
    router.push("/");
  };

  return (
    <div className="logo-area" onClick={goToHome}>
      <div className="sprite-animation"></div>
      <Image className="csgold-text-logo" src="/assets/logo.svg" alt="Logo" width={150} height={30} />
    </div>
  );
};

export { LogoArea };
