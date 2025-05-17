import { Dialog, DialogPanel } from "@headlessui/react";
import { memo } from "react";
import { twMerge } from "tailwind-merge";

import CloseIcon from "@/icons/close.svg";
import { cn } from "@/lib/utils";

import { Loader } from "./loader";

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
}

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
    loading = false,
    titleClassName,
    layoutClassName,
  }: ModalProps) => {
    return (
      <Dialog
        as="div"
        className={cn(
          "fixed inset-0 z-[101] flex h-screen w-screen animate-fade-in  items-center justify-center bg-black/40 text-white max-md:items-end",
          layoutClassName,
        )}
        onClose={onClose}
        open={isOpen}
      >
        <DialogPanel
          className={twMerge(
            "!max-w-screen p-6 relative overflow-hidden border border-dark-1 bg-dark-4 transition-all duration-300 ease-in-out md:h-auto flex items-center justify-center md:w-full md:max-w-[800px] md:rounded-md max-md:h-4/5 animate-slide-in-bottom",
            className,
          )}
        >
          <div className="flex size-full flex-col">
            {showHeader && title && (
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {titleIcon && (
                    <span className=" [&>*]:text-yellow-2">{titleIcon}</span>
                  )}
                  <span className="text-lg font-semibold leading-none text-white">
                    {title}
                  </span>
                </div>
                {disableXButton || (
                  <div
                    className="cursor-pointer text-foreground transition-colors hover:text-yellow-2"
                    onClick={() => {
                      onClose();
                    }}
                  >
                    <CloseIcon className="size-5" />
                  </div>
                )}
              </div>
            )}
            <div className="hide-scrollbar flex size-full flex-col overflow-y-auto">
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
);

Modal.displayName = "Modal";

export { Modal };
