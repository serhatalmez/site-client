"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { isBrowser } from "@/utils/is-browser";

export function UsernameChangeChecker() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { openModal } = useModal(EModalType.CHANGE_USERNAME_REMINDER);

  useEffect(() => {
    if (me && me.lastUsernameChange === null) {
      if (isBrowser()) {
        const item = localStorage.getItem("ask_for_username_change");

        if (item === undefined || item === null) {
          localStorage.setItem("ask_for_username_change", "true");
        }

        if (item !== "false") {
          openModal();
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  return null;
}
