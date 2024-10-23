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
        <div className="loading-icon">
          <div className="sprite-animation">
          </div>
        </div>
        <Image src="/assets/logo.svg" alt="Logo" width={240} height={100} />
      </div>
  );
};

export {LogoArea};
