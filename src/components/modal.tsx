import CloseIcon from "@/icons/close.svg";
import { cn } from "@/lib/utils";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { forwardRef, memo } from "react";

import { Loader } from "./loader";
import { Button } from "./ui/button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string | React.ReactNode;
  titleIcon?: React.ReactElement;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
  loading?: boolean;
  contentClassName?: string;
  fixed?: boolean;
}
const Modal = memo(
  forwardRef<HTMLDivElement, ModalProps>(
    (
      {
        isOpen,
        onClose,
        children,
        className,
        title,
        titleIcon,
        showHeader = true,
        loading = false,
        contentClassName,
        fixed = false,
      },
      ref,
    ) => {
      return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
          <Dialog.Portal forceMount>
            <Dialog.Overlay forceMount asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex h-screen w-screen md:items-center pb-16 items-end justify-center bg-dark-5/50 text-white"
              />
            </Dialog.Overlay>
            <Dialog.Content forceMount asChild>
              <motion.div
                initial={{
                  opacity: 0,

                  x: "-50%",
                  y: window.innerWidth < 768 ? "0%" : fixed ? "-24px" : "-50%",
                }}
                animate={{
                  opacity: 1,

                  x: "-50%",
                  y: window.innerWidth < 768 ? "0%" : fixed ? "0" : "-50%",
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                  x: "-50%",
                  y: window.innerWidth < 768 ? "100%" : fixed ? "24px" : "-50%",
                }}
                transition={{
                  duration: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  `fixed left-1/2 z-[100] bg-dark-1
                  max-md:w-full md:h-auto flex items-center justify-center rounded-t-xl md:rounded-xl 
                  h-[calc(100vh-120px)] max-md:bottom-0`,
                  fixed ? "md:top-20 top-1/2" : "top-1/2",
                  className,
                )}
              >
                <div className="flex size-full flex-col">
                  {showHeader && title && (
                    <div className="p-4 flex items-center justify-between border-b border-[#303942]">
                      <div className="flex items-center gap-2">
                        {titleIcon && (
                          <span className="size-5 text-light-3">
                            {titleIcon}
                          </span>
                        )}
                        <Dialog.Title className="font-semibold leading-none text-white">
                          {title}
                        </Dialog.Title>
                      </div>

                      <Dialog.Close asChild>
                        <Button
                          variant="link"
                          onClick={() => {
                            onClose();
                          }}
                          className="!size-3 p-0"
                        >
                          <CloseIcon className="!size-3" />
                        </Button>
                      </Dialog.Close>
                    </div>
                  )}
                  <div
                    className={cn(
                      "hide-scrollbar flex size-full flex-col overflow-y-auto p-4 gap-4",
                      contentClassName,
                    )}
                    ref={ref}
                  >
                    {loading ? (
                      <div className="flex size-full items-center justify-center">
                        <Loader />
                      </div>
                    ) : (
                      <>{children}</>
                    )}
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      );
    },
  ),
);

Modal.displayName = "Modal";

export { Modal };
