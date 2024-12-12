import { Dialog, DialogPanel, Transition } from "@headlessui/react";
import { XIcon } from "lucide-react";
import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";

const Modal = ({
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
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-[199] overflow-y-auto text-white"
        onClose={onClose}
        open={isOpen}
      >
        <div
          className="flex min-h-screen items-center bg-black/10 backdrop-blur-sm"
          onClick={onClickOutsideFunction}
        >
          <DialogPanel
            className={twMerge(
              "!max-w-screen relative overflow-hidden m-auto h-screen w-screen border border-gray-b bg-gray-main md:h-auto md:w-full md:max-w-[800px] md:rounded-md",
              title === "Select your cases" && "md:max-w-[1000px]",
              className,
            )}
          >
            <div className="flex size-full flex-col">
              {showHeader && (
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
              )}
              <div className="hide-scrollbar flex size-full flex-col overflow-y-auto">
                {children}
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </Transition>
  );
};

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

export { Modal };
