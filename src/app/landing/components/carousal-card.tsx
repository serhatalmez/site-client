import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem } from "@/components/carousel";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Play from "@/icons/play.svg";
import Steam from "@/icons/steam_new.svg";
import { cn } from "@/lib/utils";

type CardVariant = "welcome" | "sportsBetting";

interface CarouselCardProps {
  variant?: CardVariant;
  mode?: "single" | "carousel";
  carouselContent?: CardVariant[];
  className?: string;
}

const CarouselCard = ({
  variant = "welcome",
  mode = "single",
  carouselContent = [],
  className,
}: CarouselCardProps) => {
  const loginModal = useModal(EModalType.SSO_MODAL);

  const variants: Record<CardVariant, any> = {
    welcome: {
      background: "bg-[#3D4853]",
      badge: {
        text: "Welcome",
        className:
          "text-light-2 bg-light-2/10 shadow-[inset_0px_1px_0px_rgba(186,_206,_255,_0.1)]",
      },
      title: "Leader Platform in Trading & Unboxing",
      button: {
        variant: "brokenWhite" as const,
        icon: <Steam className="!size-[16px]" />,
        text: "Login",
        onClick: () => {
          loginModal.openModal({ mode: "login" });
        },
      },
      hasBlur: true,
      hasBackgroundImage: false,
      imagePath: "",
    },
    sportsBetting: {
      background: "bg-[#242B32]",
      badge: {
        text: "Now Live",
        className:
          "text-green-5 bg-green-5/10 shadow-[inset_0px_1px_0px_rgba(0,_255,_106,_0.1)]",
      },
      title: "Sports Betting",
      button: {
        variant: "green" as const,
        text: "Play Now",
      },
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/sports-betting.webp",
    },
  };

  const renderCard = (cardVariant: CardVariant) => {
    const config = variants[cardVariant];

    return (
      <div
        className={cn(
          "relative flex size-full flex-col justify-between gap-6 overflow-hidden rounded-xl border border-white/10 px-6 py-5",
          config.background,
          cardVariant === "sportsBetting" && "select-none",
          className,
        )}
      >
        {config.hasBlur && (
          <div className="absolute -right-20 top-32 size-[260px] rounded-full bg-[#D9D9D9] blur-3xl"></div>
        )}
        {config.hasBackgroundImage && config.imagePath && (
          <div className="pointer-events-none right-0 absolute md:right-0 top-0 size-full">
            <Image
              src={config.imagePath}
              alt="Sports Betting"
              layout="fill"
              objectFit="cover"
              className="object-right-top"
            />
          </div>
        )}
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              "w-fit gap-1 rounded-full px-3 py-1 text-sm font-semibold",
              config.badge.className,
            )}
          >
            {config.badge.text}
          </div>
          <div className="text-lg md:text-xl font-bold text-light-1">
            {config.title}
          </div>
        </div>
        <Button
          variant={config.button.variant}
          className="w-fit gap-3"
          onClick={config.button.onClick}
        >
          {config.button.icon && config.button.icon}
          <span className="text-base">{config.button.text}</span>
        </Button>
      </div>
    );
  };

  if (mode === "carousel" && carouselContent.length > 0) {
    return (
      <Carousel
        opts={{
          align: "start",
          containScroll: "trimSnaps",
          skipSnaps: true,
        }}
        className="size-full overflow-hidden !p-0"
      >
        <CarouselContent>
          {carouselContent.map((cardVariant, index) => (
            <CarouselItem key={index} className="basis-full">
              {renderCard(cardVariant)}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    );
  }

  return renderCard(variant);
};

export default CarouselCard;
