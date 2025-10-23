import { motion } from "motion/react";
import { forwardRef, memo } from "react";

import CloseIcon from "@/icons/close.svg";
import { cn } from "@/lib/utils";

import { Loader } from "./loader";
import { Button } from "./ui/button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  fixed?: boolean;
  title?: string | React.ReactNode;
  titleRight?: React.ReactNode;
  titleIcon?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  insideClassName?: string;
  showHeader?: boolean;
  layoutClassName?: string;
  loading?: boolean;
  disableBackdropClose?: boolean;
}

const Modal = memo(
  forwardRef<HTMLDivElement, ModalProps>(
    (
      {
        fixed,
        onClose,
        children,
        className,
        insideClassName,
        title,
        titleIcon: TitleIcon,
        titleRight,
        loading = false,
        layoutClassName,
        disableBackdropClose = false,
      },
      ref,
    ) => {
      return (
        <>
          {/* Backdrop */}
          <motion.div
            className={cn(
              "fixed inset-0 z-[100] flex h-screen w-screen md:items-center items-end justify-center bg-black/40 text-white",
              layoutClassName,
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.86, 0, 0.14, 1] }}
            onClick={disableBackdropClose ? undefined : onClose}
          />

          {/* Modal Content */}
          <motion.div
            className={cn(
              `fixed left-1/2 top-1/2 z-[101] border border-dark-1 bg-dark-2 
               max-md:w-full md:h-auto flex items-center justify-center rounded-t-lg md:rounded-lg 
               h-[calc(100vh-120px)] max-md:top-auto max-md:bottom-16 max-md:translate-y-0 pb-6`,
              className,
            )}
            initial={{
              opacity: 0,
              scale: 0.8,
              x: "-50%",
              y: fixed ? "0%" : "-50%",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: "-50%",
              y: fixed ? "0%" : "-50%",
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              x: "-50%",
              y: fixed ? "0%" : "-50%",
            }}
            transition={{ duration: 0.3, ease: [0.86, 0, 0.14, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex size-full flex-col">
              {title && (
                <div className="mb-6 flex items-center justify-between rounded-t-lg px-6 pt-6">
                  <div className="flex items-center justify-center gap-2">
                    {TitleIcon && (
                      <TitleIcon className="size-5 !text-light-3" />
                    )}
                    <h2 className="text-lg font-semibold text-white">
                      {title}
                    </h2>
                  </div>
                  {titleRight && (
                    <div className="ml-auto mr-3">{titleRight}</div>
                  )}

                  <Button variant="link" className="!p-0" onClick={onClose}>
                    <CloseIcon className="!size-5" />
                  </Button>
                </div>
              )}
              <div
                className={cn(
                  "hide-scrollbar flex size-full flex-col overflow-y-auto px-6 pt-0 text-white max-h-[calc(100vh-12rem)]",
                  insideClassName,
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
        </>
      );
    },
  ),
);

Modal.displayName = "Modal";

export { Modal };
