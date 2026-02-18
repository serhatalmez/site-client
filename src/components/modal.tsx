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
  right?: React.ReactNode;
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
        right,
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
                className="fixed inset-0 max-md:top-[80px] max-md:bottom-16 z-[100] flex md:items-center items-end justify-center bg-dark-5/50 text-white"
              />
            </Dialog.Overlay>
            <Dialog.Content forceMount asChild>
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  `fixed left-1/2 z-[100] bg-dark-1 overflow-hidden flex flex-col rounded-t-xl md:rounded-xl
                  -translate-x-1/2 max-md:w-full max-md:bottom-16 max-md:max-h-[calc(100vh-12rem)]`,
                  fixed ? "md:top-20" : "md:top-1/2 md:-translate-y-1/2",
                  className,
                )}
              >
                <div className="flex size-full flex-col">
                  {showHeader && title && (
                    <div className="shrink-0 p-4 flex items-center justify-between border-b border-[#303942]">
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

                      <div className="flex items-center gap-3">
                        {right && right}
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
                    </div>
                  )}
                  <div
                    className={cn(
                      "hide-scrollbar flex-1 overflow-y-auto p-4 gap-4 flex flex-col",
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
