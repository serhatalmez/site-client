import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "lucide-react";
import { memo } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClickOutsideFunction?: () => void;
  disableXButton?: boolean;
  title?: string | React.ReactNode;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.2, // Faster overlay transition
    },
  },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    y: 15, // Reduced movement for better performance
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      duration: 0.1,
      stiffness: 200,
      damping: 20,
    },
  },
  exit: {
    opacity: 0,
    y: 15,
    transition: {
      duration: 0.1,
    },
  },
};

const ModalHeader = memo(
  ({
    title,
    disableXButton,
    onClose,
    onClickOutsideFunction,
  }: {
    title: string | React.ReactNode;
    disableXButton?: boolean;
    onClose: () => void;
    onClickOutsideFunction?: () => void;
  }) => (
    <div className="flex items-center justify-between px-4 pt-4">
      <span className="text-lg text-white">{title}</span>
      {!disableXButton && (
        <Button
          size="sm-icon"
          variant="ghost"
          onClick={() => {
            if (!onClickOutsideFunction) {
              onClose();
            } else {
              onClickOutsideFunction();
            }
          }}
        >
          <XIcon className="size-6" />
        </Button>
      )}
    </div>
  ),
);

ModalHeader.displayName = "ModalHeader";

const Modal = memo(
  ({
    isOpen,
    onClose,
    onClickOutsideFunction,
    disableXButton,
    children,
    className,
    title,
    showHeader = true,
  }: ModalProps) => {
    return (
      <AnimatePresence mode="wait">
        {isOpen && (
          <Dialog
            as="div"
            className="fixed inset-0 z-[101] overflow-y-auto text-white"
            onClose={onClose}
            open={isOpen}
          >
            <motion.div
              className="flex min-h-screen items-center bg-black/60" // Removed backdrop-blur, increased opacity
              onClick={onClickOutsideFunction}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
            >
              <Dialog.Panel
                as={motion.div}
                className={twMerge(
                  "!max-w-screen relative m-auto h-screen w-screen overflow-hidden border border-gray-secondary bg-dark-secondary md:h-auto md:w-full md:max-w-[800px] md:rounded-md",
                  title === "Select your cases" && "md:max-w-[1000px]",
                  className,
                )}
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layoutId="modal" // Added layoutId for smoother transitions
              >
                <div className="flex size-full flex-col">
                  {showHeader && title && (
                    <ModalHeader
                      title={title}
                      disableXButton={disableXButton}
                      onClose={onClose}
                      onClickOutsideFunction={onClickOutsideFunction}
                    />
                  )}
                  <div className="hide-scrollbar flex size-full flex-col overflow-y-auto">
                    {children}
                  </div>
                </div>
              </Dialog.Panel>
            </motion.div>
          </Dialog>
        )}
      </AnimatePresence>
    );
  },
);

Modal.displayName = "Modal";

export { Modal };
