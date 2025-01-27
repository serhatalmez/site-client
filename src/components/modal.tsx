import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "lucide-react";
import { memo } from "react";
import { twMerge } from "tailwind-merge";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClickOutsideFunction?: () => void;
  disableXButton?: boolean;
  title?: string | React.ReactNode;
  titleIcon?: React.ReactElement;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  fixed?: boolean;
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
    titleIcon,
    disableXButton,
    onClose,
    onClickOutsideFunction,
  }: {
    title: string | React.ReactNode;
    titleIcon?: React.ReactElement;
    disableXButton?: boolean;
    onClose: () => void;
    onClickOutsideFunction?: () => void;
  }) => (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {titleIcon && (
          <span className="[&>*]:size-4 [&>*]:text-gold-main">{titleIcon}</span>
        )}
        <span className="text-[16px]  text-white">{title}</span>
      </div>

      {!disableXButton && (
        <div
          className="cursor-pointer text-foreground transition-colors hover:text-gold-main"
          onClick={() => {
            if (!onClickOutsideFunction) {
              onClose();
            } else {
              onClickOutsideFunction();
            }
          }}
        >
          <XIcon className="size-5" />
        </div>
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
    titleIcon,
    showHeader = true,
    fixed,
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
              className={twMerge(
                "inset-0 min-h-screen items-center w-full bg-black/60 backdrop-blur-sm",
                !fixed && "flex",
                fixed && "pt-48",
              )} // Removed backdrop-blur, increased opacity
              onClick={onClickOutsideFunction}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
            >
              <Dialog.Panel
                as={motion.div}
                className={twMerge(
                  "!max-w-screen p-4 relative m-auto h-screen w-screen overflow-hidden border border-gray-secondary bg-dark-secondary md:h-auto md:w-full md:max-w-[800px] md:rounded-md",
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
                      titleIcon={titleIcon}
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
