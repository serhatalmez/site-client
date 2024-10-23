import { Dialog, DialogPanel, Transition } from "@headlessui/react";
import Image from "next/image";
import { Fragment } from "react";

import { Button } from "@/components/Button";

import "@/components/Modal/Modal.scss";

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
        className={`m-modal-wrap ${className ? className : ""}`}
        onClose={onClose}
        open={isOpen}
      >
        <div className="alpha" onClick={onClickOutsideFunction}>
          <DialogPanel className="m-modal-container gradient-border">
            <div className="wrap">
              {showHeader && (
                <div className="wrapper-top">
                  <span className="title">{title}</span>
                  {!disableXButton && (
                    <Button
                      type="button"
                      className="btn-close"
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

              <div id="modal-content" className="m-modal-content">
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
