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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

const NotVerified = () => {
  const { me, emailData } = useAppStore();
  const [timer, setTimer] = useState(0);

  const queryClient = useQueryClient();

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

  if (me === null) {
    return null;
  }

  if (isPending) {
    return null;
  }

  if (emailData === null || emailData.verified) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-999999 flex items-center justify-center bg-dark-5/50">
      <div className="flex w-full flex-col rounded-xl bg-dark-1 md:w-[390px]">
        <div className="flex w-full items-center justify-between gap-2 border-b border-light-5 p-4 ">
          <span className="font-semibold text-light-1">Verify Email</span>
        </div>
        <div className="flex w-full flex-col gap-4 p-4">
          <span className="text-xs font-medium text-light-4">
            <Trans id="notVerified.message">
              Please verify your email in order to continue
            </Trans>
          </span>

          <Input
            variant={"tertiary"}
            value={me.email || ""}
            icon={Mail}
            disabled
            className="h-12 disabled:text-opacity-100"
          />

          <Button
            onClick={async () => {
              await resendVerificationEmail();

              refetch();
            }}
            disabled={timer > 0}
          >
            {timer > 0 ? `Resend email in ${timer}s` : "Resend email"}
          </Button>

          {me.primaryAuthMethod !== "CSGOLD" &&
            me.primaryAuthMethod !== "GOOGLE" && (
              <Button
                className="mr-1 flex h-10 cursor-pointer items-center justify-center text-sm font-semibold text-white"
                onClick={async () => {
                  await removeEmail();

                  await queryClient.invalidateQueries({ queryKey: ["GET_ME"] });

                  refetch();
                }}
                variant={"red"}
              >
                Remove email
              </Button>
            )}

          {me.primaryAuthMethod === "CSGOLD" && (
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
        </div>
      </div>
    </div>
  );
};

export { NotVerified };
