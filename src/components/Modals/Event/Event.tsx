import React from "react";
import { X } from "lucide-react";
import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@radix-ui/react-accordion";

const EventTimer = ({ endDate }: { endDate: string }) => {
  const [timeUnits, setTimeUnits] = React.useState({
    days: "0",
    hours: "0",
    minutes: "0",
    seconds: "0",
  });

  React.useEffect(() => {
    const updateTimer = () => {
      const [day, month, year] = endDate.split("/").map(Number);
      const end = new Date(year, month - 1, day).getTime();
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
    <div className="relative flex h-[70px] w-[360px] flex-row items-center justify-center gap-10 overflow-hidden rounded">
      <div className="absolute w-32 h-6 rounded-full -top-8 left-14 blur-lg" />
      {Object.entries({
        Days: timeUnits.days,
        Hours: timeUnits.hours,
        Mins: timeUnits.minutes,
        Secs: timeUnits.seconds,
      }).map(([label, value]) => (
        <div
          key={label}
          className="z-10 flex flex-col items-center p-2 rounded-lg bg-dark-secondary"
        >
          <span className="text-lg font-semibold text-white">{value}</span>
          <span className="text-sm font-semibold text-white opacity-50">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

const Event = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const eventData = data?.EVENT;
  return (
    <div className="fixed z-50 transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
      <Modal
        className="!h-[360px] !max-h-[360px] !w-[400px] !max-w-[400px] rounded-lg bg-gray-05 text-white"
        isOpen={openedModals.EVENT === true}
        onClose={() => toggleModal(EModalType.EVENT, "close")}
        showHeader={true}
        title={eventData?.title || "Event"}
      >
        <div className="flex flex-col h-full">
          <div className="flex flex-col items-center justify-center flex-1 p-4 space-y-4">
            <div className="w-full p-4 bg-dark-secondary">
              <p className="text-center text-gray-300">
                {eventData?.description}
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {eventData?.items &&
                Object.entries(eventData.items).map(([title, description]) => (
                  <AccordionItem key={title} value={title}>
                    <AccordionTrigger className="text-gold-main">
                      {title}
                    </AccordionTrigger>
                    <AccordionContent>{description}</AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
            <div className="flex items-center justify-center">
              <EventTimer endDate={eventData?.endDate || "31/12/2024"} />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { Event };
