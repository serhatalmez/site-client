"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";

import { useAppStore } from "@/features/app/store";
import {
  checkEmail,
  logout,
  removeEmail,
  resendVerificationEmail,
} from "@/features/auth/domain";
import { useSocket } from "@/hooks/useSocket";
import Logout from "@/icons/logout.svg";

import { Button } from "./ui/button";

const NotVerified = () => {
  const { me, emailData } = useAppStore();
  const [timer, setTimer] = useState(0);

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
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-dark-4/25 backdrop-blur-sm">
      <div className="rounded-md border border-modal-b bg-dark-4 p-6 text-center shadow-md">
        <Image
          src="https://cdn.csgold.bet/assets/v2/logo.svg"
          alt="CSGODIAMONDS"
          width={123}
          height={24}
          className="size-10 w-full"
          priority
        />

        <div className="my-7 flex flex-col gap-2 border border-error-toast bg-gradient-to-t from-transparent to-error-toast/10 px-1 py-2">
          <div className="text-base text-white">
            Your email is not verified.
          </div>
        </div>

        <div className="flex max-w-[535px] flex-col gap-2">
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

          <Button
            onClick={async () => {
              await resendVerificationEmail();

              refetch();
            }}
            disabled={timer > 0}
          >
            {timer > 0 ? `Resend email in ${timer}s` : "Resend email"}
          </Button>

          <Button
            variant="ghost"
            className="flex items-center gap-2 hover:text-red-500"
            onClick={() => logoutMutation.mutate()}
            loading={logoutMutation.isPending}
            size="sm"
          >
            <Logout />
            <span className="text-sm font-semibold">
              {" "}
              <Trans id="profile.overview.logout">Log Out</Trans>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export { NotVerified };

