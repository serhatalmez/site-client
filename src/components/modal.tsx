import { Dialog, DialogPanel } from "@headlessui/react";
import { AnimatePresence } from "framer-motion";
import { XIcon } from "lucide-react";
import { memo } from "react";
import { twMerge } from "tailwind-merge";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  disableXButton?: boolean;
  title?: string | React.ReactNode;
  titleIcon?: React.ReactElement;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  layoutClassName?: string;
}

const overlayVariants = {
  hidden: {
    opacity: 0,
    backgroundColor: "rgba(0, 0, 0, 0)",
    backdropFilter: "blur(0px)",
    transition: {
      duration: 0.15, // Faster overlay transition
    },
  },
  visible: {
    opacity: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(8px)",
    transition: {
      duration: 0.15, // Faster overlay transition
    },
  },
};

const Modal = memo(
  ({
    isOpen,
    onClose,
    disableXButton,
    children,
    className,
    title,
    titleIcon,
    showHeader = true,
    layoutClassName,
  }: ModalProps) => {
    return (
      <AnimatePresence mode="wait">
        {isOpen && (
          <Dialog
            as="div"
            className="fixed inset-0 z-[101] flex h-screen w-screen items-center justify-center bg-black/20 text-white backdrop-blur-sm max-md:items-end"
            onClose={onClose}
            open={isOpen}
          >
            <DialogPanel
              className={twMerge(
                "!max-w-screen p-6 relative overflow-hidden border border-dark-4 bg-dark-4 md:h-auto flex items-center justify-center md:w-full md:max-w-[800px] md:rounded-md max-md:h-4/5",
                className,
              )}
            >
              <div className="flex flex-col size-full">
                {showHeader && title && (
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {titleIcon && (
                        <span className=" [&>*]:text-yellow-2">
                          {titleIcon}
                        </span>
                      )}
                      <span className="text-xl font-semibold leading-none text-white">
                        {title}
                      </span>
                    </div>
                    {disableXButton || (
                      <div
                        className="transition-colors cursor-pointer text-foreground hover:text-yellow-2"
                        onClick={() => {
                          onClose();
                        }}
                      >
                        <XIcon className="size-5" />
                      </div>
                    )}
                  </div>
                )}
                <div className="flex flex-col overflow-y-auto hide-scrollbar size-full">
                  {children}
                </div>
              </div>
            </DialogPanel>
          </Dialog>
        )}
      </AnimatePresence>
    );
  },
);

Modal.displayName = "Modal";

export { Modal };
