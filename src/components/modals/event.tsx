"client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

import { SnowEffect } from "./event-snow";
const EventTimer = ({ endDate }: { endDate: string }) => {
  const [timeUnits, setTimeUnits] = React.useState({
    days: "0",
    hours: "0",
    minutes: "0",
    seconds: "0",
  });

  React.useEffect(() => {
    const updateTimer = () => {
      const end = new Date(endDate).getTime();
      const now = new Date().getTime();
      const difference = end - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeUnits({
          days: days.toString().padStart(2, "0"),
          hours: hours.toString().padStart(2, "0"),
          minutes: minutes.toString().padStart(2, "0"),
          seconds: seconds.toString().padStart(2, "0"),
        });
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="relative flex w-full flex-row items-center justify-between gap-2 overflow-hidden px-4">
      {Object.entries({
        Days: timeUnits.days,
        Hours: timeUnits.hours,
        Mins: timeUnits.minutes,
        Sec: timeUnits.seconds,
      }).map(([label, value]) => (
        <div
          key={label}
          className="flex w-20 flex-col items-center justify-center rounded-lg border border-gray-17 bg-dark-secondary p-3"
        >
          <span className="text-2xl font-bold text-white">{value}</span>
          <span className="text-sm text-gray-t">{label}</span>
        </div>
      ))}
    </div>
  );
};

interface CustomAccordionTriggerProps {
  children: React.ReactNode;
  _className?: string;
  [key: string]: unknown;
}

const CustomAccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  CustomAccordionTriggerProps
>(({ children, _className, ...props }, ref) => (
  <AccordionTrigger
    ref={ref}
    className="group flex w-full items-center justify-between rounded-lg bg-dark-secondary p-4 text-left hover:bg-gray-17"
    {...props}
  >
    <span className="text-white">{children as React.ReactNode}</span>
    <ChevronDown className="size-5 text-gold-main transition-transform duration-200 group-data-[state=open]:rotate-180" />
  </AccordionTrigger>
));

CustomAccordionTrigger.displayName = "CustomAccordionTrigger";

const Event = () => {
  const { openedModals, toggleModal, data } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
      data: state.data,
    })),
  );
  const eventData = data?.EVENT;
  const router = useRouter();

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="!max-h-[80vh] !w-[400px] !max-w-[400px] overflow-y-auto rounded-2xl border border-[#111111] bg-gray-05 text-white"
        isOpen={openedModals.EVENT === true}
        onClose={() => toggleModal(EModalType.EVENT, "close")}
        showHeader={true}
        title={
          <div className="relative inline-flex items-center gap-2">
            <div className="relative">
              <Icons.Coin className="size-6" />
              <Icons.SantaHat className="absolute -left-1 -top-2 size-5" />
            </div>
            <span className="text-xl font-bold">
              {eventData?.title || "Lorem ipsum dolor sit amet"}
            </span>
          </div>
        }
      >
        <SnowEffect />
        <div className="flex flex-col space-y-6 p-4">
          {/* Hero section */}

          <div className="relative overflow-hidden rounded-lg border border-gray-17 bg-dark-secondary">
            <div className="absolute right-0 top-0">
              <Icons.Coin className="size-40 opacity-20" />
              <Icons.Coin className="absolute right-2 top-1/2 size-12 -translate-y-1/2 opacity-80" />
              <Icons.Coin className="absolute right-16 top-16 size-10 -translate-y-1/2 opacity-60 blur-sm" />
              <Icons.Coin className="absolute right-28 top-14 size-8 -translate-y-1/2 opacity-30 blur-sm" />
            </div>
            <div className="relative z-10 p-6">
              <h2 className="mb-2 text-3xl font-bold text-white">
                {eventData?.title || "Lorem ipsum dolor sit amet"}
              </h2>
              <p className="text-lg leading-relaxed text-gray-t">
                {eventData?.description ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod."}
              </p>
            </div>
          </div>
          {eventData?.endDate && <EventTimer endDate={eventData.endDate} />}

          {/* Accordion section */}
          <div className="px-4">
            <Accordion
              type="single"
              collapsible
              className="flex flex-col space-y-2"
            >
              {eventData?.items
                ? Object.entries(eventData.items).map(
                    ([title, description]) => (
                      <AccordionItem
                        key={title}
                        value={title}
                        className="rounded-lg border-none"
                      >
                        <CustomAccordionTrigger>{title}</CustomAccordionTrigger>
                        <AccordionContent className="bg-gray-05 px-4 py-3 text-gray-300">
                          {description as string}
                        </AccordionContent>
                      </AccordionItem>
                    ),
                  )
                : ["Prize Pool", "How to Participate", "Rules"].map((title) => (
                    <AccordionItem
                      key={title}
                      value={title}
                      className="rounded-lg border-none"
                    >
                      <CustomAccordionTrigger>{title}</CustomAccordionTrigger>
                      <AccordionContent className="bg-gray-05 px-4 py-3 text-gray-300">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      </AccordionContent>
                    </AccordionItem>
                  ))}
            </Accordion>
          </div>
          <Button
            variant="default"
            onClick={async () => {
              router.push(eventData?.link || "/");
              toggleModal(EModalType.EVENT, "close");
            }}
          >
            Go to {eventData?.title}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export { Event };
