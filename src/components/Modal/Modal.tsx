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
          className="min-h-screen px-4 flex items-center backdrop-blur-sm bg-black/10"
          onClick={onClickOutsideFunction}
        >
          <DialogPanel className="relative bg-[#0A0A0A] w-full max-w-[800px] m-auto rounded-md">
            <div className="flex flex-col w-full h-full">
              {showHeader && (
                <div className="flex items-center justify-between px-4 pt-4">
                  <span className="text-white text-lg font-medium">
                    {title}
                  </span>
                  {!disableXButton && (
                    <Button
                      size={"sm-icon"}
                      variant={"secondary"}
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

              <div className="flex flex-col w-full h-full overflow-y-auto">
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
