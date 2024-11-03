import { Dialog, DialogPanel, Transition } from "@headlessui/react";
import Image from "next/image";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";

const Modal = ({
  isOpen,
  onClose,
  onClickOutsideFunction,
  disableXButton,
  children,
  title,
  className,
  showHeader = true,
}: ModalProps) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto"
        onClose={onClose}
        open={isOpen}
      >
        <div
          className="flex min-h-screen items-center bg-black/10 px-4 backdrop-blur-sm"
          onClick={onClickOutsideFunction}
        >
          <DialogPanel className="relative m-auto w-full max-w-[800px] rounded-md bg-[#0A0A0A]">
            <div className="flex size-full flex-col">
              {showHeader && (
                <div className="flex items-center justify-between px-4 pt-4">
                  <span className="text-lg font-medium text-white">
                    {title}
                  </span>
                  {!disableXButton && (
                    <Button
                      size="sm-icon"
                      variant="secondary"
                      onClick={() => {
                        if (!onClickOutsideFunction) {
                          onClose();
                        } else {
                          onClickOutsideFunction();
                        }
                      }}
                    >
                      <Image
                        width={16}
                        height={16}
                        src="/assets/img/app/x.svg"
                        alt="Close"
                      />
                    </Button>
                  )}
                </div>
              )}

              <div className="flex size-full flex-col overflow-y-auto">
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
  title?: string;
  children: React.ReactNode;
  className?: string;
  showHeader?: boolean;
}

export { Modal };
