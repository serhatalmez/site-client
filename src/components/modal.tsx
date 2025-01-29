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
    <div className="flex items-center justify-between bg-gray-secondary p-6 py-4">
      <div className="flex items-center gap-3">
        {titleIcon && (
          <div className="rounded bg-gold-light p-2 shadow-inner">
            <span className="[&>*]:size-5 [&>*]:text-gray-secondary">
              {titleIcon}
            </span>
          </div>
        )}
        <span className="text-xl font-semibold leading-none text-white">
          {title}
        </span>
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
                "inset-0 min-h-screen items-center w-full",
                !fixed && "flex",
                fixed && "pt-48",
              )} // Removed backdrop-blur, increased opacity
              onClick={onClickOutsideFunction}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
              aria-hidden="true"
            >
              <Dialog.Panel
                className={twMerge(
                  "!max-w-screen relative m-auto h-screen w-screen overflow-hidden border border-gray-main bg-gray-main md:h-auto md:w-full md:max-w-[800px] md:rounded-md",
                  className,
                )}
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
                  <div className="hide-scrollbar flex size-full flex-col overflow-y-auto p-6">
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
