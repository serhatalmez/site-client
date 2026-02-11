import CloseIcon from "@/icons/close.svg";
import { cn } from "@/lib/utils";
import { Dialog, DialogPanel } from "@headlessui/react";
import { forwardRef, memo } from "react";

import { Loader } from "./loader";
import { Button } from "./ui/button";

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
  loading?: boolean;
  titleClassName?: string;
  contentClassName?: string;
}
const Modal = memo(
  forwardRef<HTMLDivElement, ModalProps>(
    (
      {
        isOpen,
        onClose,
        disableXButton,
        children,
        className,
        title,
        titleIcon,
        showHeader = true,
        loading = false,
        layoutClassName,
        titleClassName,
        contentClassName,
      },
      ref,
    ) => {
      return (
        <Dialog
          as="div"
          className={cn(
            "fixed inset-0 z-[100] flex h-screen w-screen animate-fade-in md:items-center pb-16 items-end justify-center bg-dark-4/40 text-white",
            layoutClassName,
          )}
          onClose={onClose}
          open={isOpen}
        >
          <DialogPanel
            className={cn(
              `relative bg-dark-1 transition-all duration-300 
              ease-in-out max-md:w-full md:h-auto flex items-center justify-center rounded-t-xl md:rounded-xl 
              h-[calc(100vh-120px)] animate-slide-in-bottom`,
              className,
            )}
          >
            <div className="flex size-full flex-col">
              {showHeader && title && (
                <div className="p-4 flex items-center justify-between border-b border-[#303942]">
                  <div className="flex items-center gap-2">
                    {titleIcon && (
                      <span className="size-5 text-light-3">{titleIcon}</span>
                    )}
                    <span
                      className={cn(
                        "font-semibold leading-none text-white",
                        titleClassName,
                      )}
                    >
                      {title}
                    </span>
                  </div>
                  {disableXButton || (
                    <Button
                      variant="link"
                      onClick={() => {
                        onClose();
                      }}
                      className="!size-3 p-0"
                    >
                      <CloseIcon className="!size-3" />
                    </Button>
                  )}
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
          </DialogPanel>
        </Dialog>
      );
    },
  ),
);

Modal.displayName = "Modal";

export { Modal };

