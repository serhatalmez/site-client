"use client";

import { useAppStore } from "@/features/app/store";
import {
  checkEmail,
  logout,
  removeEmail,
  resendVerificationEmail,
} from "@/features/auth/domain";
import { useSocket } from "@/hooks/useSocket";
import CloseIcon from "@/icons/close.svg";
import Logout from "@/icons/logout.svg";
import Mail from "@/icons/mail.svg";
import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

const NotVerified = () => {
  const { me, emailData } = useAppStore();
  const [timer, setTimer] = useState(0);
  const [closeForNow, setCloseForNow] = useState(false);
  const [modalType, setModalType] = useState<"resend" | "remove">("resend");
  const onClose = () => {
    setCloseForNow(true);
  };

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
    },
  });

  const {
    data: checkEmailData,
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["checkEmail"],
    queryFn: checkEmail,
  });

  useSocket({
    event: "email_verified",
    handler(data: { verified: boolean }) {
      if (data.verified) {
        window.location.reload();
      }
    },
  });

  useEffect(() => {
    if (checkEmailData && checkEmailData.success) {
      useAppStore.setState({ emailData: checkEmailData.data });
      setTimer(checkEmailData.data?.timer ?? 0);
    }
  }, [checkEmailData]);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleTabChange = (type: "resend" | "remove") => {
    setModalType(type);
  };

  if (me === null) {
    return null;
  }

  if (isPending) {
    return null;
  }

  if (emailData === null || emailData.verified) {
    return null;
  }

  console.log({ emailData, me });

  if (closeForNow) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-dark-5/50">
      <div className="bg-dark-1 rounded-xl w-full md:w-[390px] flex flex-col">
        <div className="p-4 gap-2 border-b border-light-5 w-full flex items-center justify-between ">
          <span className="font-semibold text-light-1">Verify Email</span>
          <Button
            variant="link"
            onClick={() => {
              onClose();
            }}
            className="!size-3 p-0"
          >
            <CloseIcon className="!size-3" />
          </Button>
        </div>
        <div className="flex w-full flex-col gap-4 p-4">
          <span className="text-xs text-light-4 font-medium">
            <Trans id="notVerified.message">
              Please verify your email in order to continue
            </Trans>
          </span>
          <Input
            variant={"tertiary"}
            value={me.email || ""}
            icon={Mail}
            disabled
            className="disabled:text-opacity-100 h-12"
            right={
              <div
                className="text-light-4 text-sm font-semibold h-10 flex items-center justify-center mr-1 cursor-pointer"
                onClick={() => {
                  handleTabChange("remove");
                }}
              >
                Remove
              </div>
            }
          />
          {modalType === "remove" && (
            <>
              {me.primaryAuthMethod !== "GOOGLE" &&
                me.primaryAuthMethod !== "CSGOLD" && (
                  <Button
                    onClick={async () => {
                      await removeEmail();

                      refetch();
                    }}
                  >
                    Remove email
                  </Button>
                )}
            </>
          )}

          {modalType === "resend" && (
            <Button
              onClick={async () => {
                await resendVerificationEmail();

                refetch();
              }}
              disabled={timer > 0}
            >
              {timer > 0 ? `Resend email in ${timer}s` : "Resend email"}
            </Button>
          )}

          {modalType === "resend" && (
            <Button
              variant="link"
              className="flex items-center gap-2 hover:text-red-500"
              onClick={() => logoutMutation.mutate()}
              loading={logoutMutation.isPending}
              size="sm"
            >
              <Logout />
              <span className="text-sm font-semibold">
                <Trans id="profile.overview.logout">Log Out</Trans>
              </span>
            </Button>
          )}

          {modalType === "remove" && (
            <Button
              variant="link"
              onClick={() => {
                handleTabChange("resend");
              }}
              className="w-full text-center p-0"
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export { NotVerified };

