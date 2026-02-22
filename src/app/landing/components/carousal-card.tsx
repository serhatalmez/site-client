import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/carousel";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import NoPurchase from "@/icons/no_purchase.svg";
import Steam from "@/icons/steam_new.svg";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

type CardVariant = "welcome" | "sports_betting" | "coldzera" | "proycon" | "play_today" | "leaderboard";

interface CarouselCardProps {
  variant?: CardVariant;
  mode?: "single" | "carousel";
  carouselContent?: CardVariant[];
  className?: string;
}

const CustomIndicator = () => {
  const { index, itemsCount, setIndex } = useCarousel();

  return (
    <div className="absolute bottom-6 right-8 z-10 flex space-x-1.5">
      {Array.from({ length: itemsCount }, (_, i) => (
        <Button
          key={i}
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            setIndex(i);
          }}
          className={cn(
            "!h-2 !w-2 !min-w-0 !p-0 rounded-full transition-all duration-300",
            index === i ? "!bg-white" : "!bg-white/40 hover:!bg-white/60",
          )}
        />
      ))}
    </div>
  );
};

const CarouselCard = ({
  variant = "welcome",
  mode = "single",
  carouselContent = [],
  className,
}: CarouselCardProps) => {
  const loginModal = useModal(EModalType.SSO_MODAL);
  const router = useRouter();

  const variants: Record<CardVariant, any> = {
    welcome: {
      background: "bg-[#3D4853]",
      badge: {
        text: "Welcome",
        className:
          "text-light-2 bg-light-2/10 shadow-[inset_0px_1px_0px_rgba(186,_206,_255,_0.1)]",
      },
      title: "The Best Unboxing Experience",
      button: {
        variant: "brokenWhite" as const,
        icon: <Steam className="!size-[16px]" />,
        text: "Login",
        onClick: () => {
          loginModal.openModal({ mode: "login" });
        },
      },
      hasBlur: true,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/welcome.webp",
    },
    sports_betting: {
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
        onClick: () => {
          router.push("/match-betting");
        },
      },
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/sports.webp",
    },
    coldzera: {
      background: "bg-[#242B32]",
      badge: {
        text: "Partnership",
        className:
          "text-[#FF2F71] bg-[#FF0051]/10 shadow-[inset_0px_1px_0px_rgba(255,_63,_113,_0.1)]",
      },
      title: "Coldzera Official Partner",
      button: {
        variant: "green" as const,
        text: "Learn More",
        onClick: () => {
          router.push("/blog/coldzera-partnership-csgodiamons-rebrand");
        },
      },
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/coldzera.webp",
    },
    proycon: {
      background: "bg-[#242B32]",
      badge: {
        text: "Partnership",
        className:
          "text-[#FFC12C] bg-[#E4A50C]/10 shadow-[inset_0px_1px_0px_rgba(255,_193,_44,_0.1)]",
      },
      title: "Procyon Official Partner",
      button: {
        variant: "green" as const,
        text: "Learn More",
        onClick: () => {
          router.push("/blog/csgodiamond-partnership-procyon-esports");
        },
      },
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/proycon.webp",
    },
    play_today: {
      background: "bg-[#242B32]",
      badge: {
        text: "No Purchase Required",
        className:
          "text-[#00FF6A] bg-[#00FF6A]/10 shadow-[inset_0px_1px_0px_rgba(0,_255,_106,_0.1)]",
        icon: <NoPurchase className="text-[#00FF6A]" />,
      },
      title: "Play For Free Today",
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/play_today.webp",
    },
    leaderboard: {
      background: "bg-[#242B32]",
      badge: {
        text: "Join Today",
        className:
          "text-[#FFC12C] bg-[#FFC12C]/10 shadow-[inset_0px_1px_0px_rgba(255,_193,_44,_0.1)]",
      },
      title: (
        <span className="flex items-center gap-2">
          <Coin className="!size-4" />
          150,000 Up For Grabs
        </span>
      ),
      button: {
        variant: "green" as const,
        text: "Enter Now",
        rightIcon: <ChevronDown className="!size-4 -rotate-90" />,
        onClick: () => {
          router.push("/leaderboard");
        },
      },
      hasBlur: false,
      hasBackgroundImage: true,
      imagePath: "/assets/cards/leaderboard.webp",
    },
  };

  const renderCard = (cardVariant: CardVariant) => {
    const config = variants[cardVariant];

    return (
      <div
        className={cn(
          "relative flex size-full flex-col justify-between gap-6 overflow-hidden rounded-xl px-6 py-5",
          config.background,
          cardVariant === "sports_betting" && "select-none",
          className,
        )}
      >
        {config.hasBlur && (
          <div className="absolute -right-20 top-32 size-[260px] rounded-full bg-[#D9D9D9] blur-3xl"></div>
        )}
        {config.hasBackgroundImage && config.imagePath && (
          <div className="pointer-events-none absolute right-0 top-0 size-full z-0">
            <Image
              src={config.imagePath}
              alt="Sports Betting"
              layout="fill"
              objectFit="cover"
              className="object-right-top"
            />
          </div>
        )}
        <div className="flex flex-col gap-4 relative z-10">
          <div
            className={cn(
              "w-fit flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
              config.badge.className,
            )}
          >
            {config.badge.icon && config.badge.icon}
            {config.badge.text}
          </div>
          <div className="text-lg md:text-xl font-bold text-light-1">
            {config.title}
          </div>
        </div>
        {config.button ? (
          <Button
            variant={config.button.variant}
            className="w-fit gap-3 relative z-10"
            onClick={config.button.onClick}
          >
            {config.button.icon && config.button.icon}
            <span className="text-base">{config.button.text}</span>
            {config.button.rightIcon && config.button.rightIcon}
          </Button>
        ) : (
          <div className="h-10 invisible" />
        )}
      </div>
    );
  };

  if (mode === "carousel" && carouselContent.length > 0) {
    return (
      <Carousel
        className="size-full overflow-hidden !p-0"
        autoSlide={true}
        autoSlideInterval={5000}
      >
        <CarouselContent>
          {carouselContent.map((cardVariant, index) => (
            <CarouselItem key={index} className="basis-full px-2">
              {renderCard(cardVariant)}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CustomIndicator />
      </Carousel>
    );
  }

  return renderCard(variant);
};

export default CarouselCard;
