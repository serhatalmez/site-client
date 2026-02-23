"use client";
import {
  Children,
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion, Transition, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type CarouselContextType = {
  index: number;
  setIndex: (newIndex: number) => void;
  itemsCount: number;
  setItemsCount: (newItemsCount: number) => void;
  disableDrag: boolean;
  disableSnap: boolean;
  isDragging: boolean;
  setIsDragging: (isDragging: boolean) => void;
  autoSlide: boolean;
  autoSlideInterval: number;
};

const CarouselContext = createContext<CarouselContextType | undefined>(
  undefined,
);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within an CarouselProvider");
  }
  return context;
}

export type CarouselProviderProps = {
  children: ReactNode;
  initialIndex?: number;
  onIndexChange?: (newIndex: number) => void;
  disableDrag?: boolean;
  disableSnap?: boolean;
  autoSlide?: boolean;
  autoSlideInterval?: number;
};

function CarouselProvider({
  children,
  initialIndex = 0,
  onIndexChange,
  disableDrag = false,
  disableSnap = false,
  autoSlide = false,
  autoSlideInterval = 5000,
}: CarouselProviderProps) {
  const [index, setIndex] = useState<number>(initialIndex);
  const [itemsCount, setItemsCount] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleSetIndex = (newIndex: number) => {
    setIndex(newIndex);
    onIndexChange?.(newIndex);
  };

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!autoSlide || isDragging || itemsCount === 0) {
      return;
    }

    const interval = setInterval(() => {
      setIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % itemsCount;
        onIndexChange?.(nextIndex);
        return nextIndex;
      });
    }, autoSlideInterval);

    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, isDragging, itemsCount, onIndexChange]);

  return (
    <CarouselContext.Provider
      value={{
        index,
        setIndex: handleSetIndex,
        itemsCount,
        setItemsCount,
        disableDrag,
        disableSnap,
        isDragging,
        setIsDragging,
        autoSlide,
        autoSlideInterval,
      }}
    >
      {children}
    </CarouselContext.Provider>
  );
}

export type CarouselProps = {
  children: ReactNode;
  className?: string;
  initialIndex?: number;
  index?: number;
  onIndexChange?: (newIndex: number) => void;
  disableDrag?: boolean;
  disableSnap?: boolean;
  edgeGradient?: boolean;
  edgeGradientClassName?: string;
  autoSlide?: boolean;
  autoSlideInterval?: number;
};

function Carousel({
  children,
  className,
  initialIndex = 0,
  index: externalIndex,
  onIndexChange,
  disableDrag = false,
  disableSnap = false,
  edgeGradient = false,
  edgeGradientClassName,
  autoSlide = false,
  autoSlideInterval = 5000,
}: CarouselProps) {
  const [internalIndex, setInternalIndex] = useState<number>(initialIndex);
  const isControlled = externalIndex !== undefined;
  const currentIndex = isControlled ? externalIndex : internalIndex;

  const handleIndexChange = (newIndex: number) => {
    if (!isControlled) {
      setInternalIndex(newIndex);
    }
    onIndexChange?.(newIndex);
  };

  return (
    <CarouselProvider
      initialIndex={currentIndex}
      onIndexChange={handleIndexChange}
      disableDrag={disableDrag}
      disableSnap={disableSnap}
      autoSlide={autoSlide}
      autoSlideInterval={autoSlideInterval}
    >
      <div className={cn("group/hover relative", className)}>
        <div className="overflow-hidden">{children}</div>

        <div
          className={cn(
            "pointer-events-none absolute left-0 opacity-0 top-0 transition-opacity duration-200 h-full w-12 bg-gradient-to-r from-dark-2 to-transparent",
            edgeGradientClassName,
            edgeGradient && currentIndex > 0 && "opacity-100",
          )}
        />
      </div>
    </CarouselProvider>
  );
}

export type CarouselNavigationProps = {
  className?: string;
  classNameButton?: string;
  alwaysShow?: boolean;
};

function CarouselNavigation({
  className,
  classNameButton,
  alwaysShow,
}: CarouselNavigationProps) {
  const { index, setIndex, itemsCount } = useCarousel();

  return (
    <div
      className={cn(
        "pointer-events-none absolute left-[-12.5%] top-1/2 flex w-[125%] -translate-y-1/2 justify-between px-2",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Previous slide"
        className={cn(
          "pointer-events-auto h-fit w-fit rounded-full bg-zinc-50 p-2 transition-opacity duration-300 dark:bg-zinc-950",
          alwaysShow
            ? "opacity-100"
            : "opacity-0 group-hover/hover:opacity-100",
          alwaysShow
            ? "disabled:opacity-40"
            : "group-hover/hover:disabled:opacity-40",
          classNameButton,
        )}
        disabled={index === 0}
        onClick={() => {
          if (index > 0) {
            setIndex(index - 1);
          }
        }}
      >
        <ChevronLeft
          className="dark:stroke-zinc-50 stroke-zinc-600"
          size={16}
        />
      </button>
      <button
        type="button"
        className={cn(
          "pointer-events-auto h-fit w-fit rounded-full bg-zinc-50 p-2 transition-opacity duration-300 dark:bg-zinc-950",
          alwaysShow
            ? "opacity-100"
            : "opacity-0 group-hover/hover:opacity-100",
          alwaysShow
            ? "disabled:opacity-40"
            : "group-hover/hover:disabled:opacity-40",
          classNameButton,
        )}
        aria-label="Next slide"
        disabled={index + 1 === itemsCount}
        onClick={() => {
          if (index < itemsCount - 1) {
            setIndex(index + 1);
          }
        }}
      >
        <ChevronRight
          className="dark:stroke-zinc-50 stroke-zinc-600"
          size={16}
        />
      </button>
    </div>
  );
}

export type CarouselIndicatorProps = {
  className?: string;
  classNameButton?: string;
};

function CarouselIndicator({
  className,
  classNameButton,
}: CarouselIndicatorProps) {
  const { index, itemsCount, setIndex } = useCarousel();

  return (
    <div
      className={cn(
        "absolute bottom-0 z-10 flex w-full items-center justify-center",
        className,
      )}
    >
      <div className="flex space-x-2">
        {Array.from({ length: itemsCount }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "h-2 w-2 rounded-full transition-opacity duration-300",
              index === i
                ? "bg-zinc-950 dark:bg-zinc-50"
                : "bg-zinc-900/50 dark:bg-zinc-100/50",
              classNameButton,
            )}
          />
        ))}
      </div>
    </div>
  );
}

export type CarouselContentProps = {
  children: ReactNode;
  className?: string;
  transition?: Transition;
  disableSnap?: boolean;
};

function CarouselContent({
  children,
  className,
  transition,
  disableSnap: disableSnapProp = false,
}: CarouselContentProps) {
  const {
    index,
    setIndex,
    setItemsCount,
    disableDrag: disableDragContext,
    disableSnap: disableSnapContext,
    setIsDragging,
  } = useCarousel();
  const disableSnap = disableSnapProp || disableSnapContext;
  // When disableSnap is enabled, force drag to be enabled
  const disableDrag = disableSnap ? false : disableDragContext;
  const [visibleItemsCount, setVisibleItemsCount] = useState(1);
  const dragX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsLength = Children.count(children);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const options = {
      root: containerRef.current,
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      const visibleCount = entries.filter(
        (entry) => entry.isIntersecting,
      ).length;
      setVisibleItemsCount(visibleCount);
    }, options);

    const childNodes = containerRef.current.children;
    Array.from(childNodes).forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, [children, setItemsCount]);

  useEffect(() => {
    if (!itemsLength) {
      return;
    }

    setItemsCount(itemsLength);
  }, [itemsLength, setItemsCount]);

  const onDragEnd = () => {
    if (disableSnap) {
      return;
    }

    const x = dragX.get();
    const containerWidth = containerRef.current?.clientWidth || 0;
    const itemWidth =
      containerWidth > 0 ? containerWidth / visibleItemsCount : 0;
    const absX = Math.abs(x);

    if (!itemWidth || absX < itemWidth * 0.12) {
      return;
    }

    const steps = Math.max(1, Math.floor(absX / (itemWidth * 0.9)));

    if (x < 0 && index < itemsLength - 1) {
      setIndex(Math.min(itemsLength - 1, index + steps));
    } else if (x > 0 && index > 0) {
      setIndex(Math.max(0, index - steps));
    }
  };

  return (
    <motion.div
      drag={disableDrag ? false : "x"}
      dragElastic={disableDrag ? 0 : disableSnap ? 0 : 0.12}
      dragConstraints={
        disableDrag
          ? undefined
          : disableSnap
            ? { left: -Infinity, right: 0 }
            : {
                left: 0,
                right: 0,
              }
      }
      dragMomentum={disableDrag ? undefined : disableSnap ? false : true}
      style={{
        x: disableDrag ? undefined : dragX,
      }}
      animate={
        disableSnap
          ? {}
          : {
              translateX: `-${index * (100 / visibleItemsCount)}%`,
            }
      }
      onDragStart={() => {
        setIsDragging(true);
      }}
      onDragEnd={(event, info) => {
        setIsDragging(false);
        if (!disableDrag) {
          onDragEnd();
        }
      }}
      transition={
        transition ||
        (disableSnap
          ? {
              damping: 50,
              stiffness: 40,
              mass: 1.5,
              type: "spring",
            }
          : {
              damping: 24,
              stiffness: 120,
              mass: 0.9,
              type: "spring",
            })
      }
      className={cn(
        "flex items-center",
        !disableDrag && "cursor-grab active:cursor-grabbing",
        className,
      )}
      ref={containerRef}
    >
      {children}
    </motion.div>
  );
}

export type CarouselItemProps = {
  children: ReactNode;
  className?: string;
};

function CarouselItem({ children, className }: CarouselItemProps) {
  const { isDragging } = useCarousel();

  return (
    <motion.div
      className={cn("min-w-0 shrink-0 grow-0 overflow-hidden", className)}
      onClick={(e) => {
        if (isDragging) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      style={{
        pointerEvents: isDragging ? "none" : "auto",
      }}
    >
      {children}
    </motion.div>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselNavigation,
  CarouselIndicator,
  CarouselItem,
  useCarousel,
};
