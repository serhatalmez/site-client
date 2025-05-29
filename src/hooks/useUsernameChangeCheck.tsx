"use client";

import { useEffect, useRef } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { isBrowser } from "@/utils/is-browser";

import { useModal } from "./useModal";

export function useUsernameChangeCheck() {
  const { me, askedForUsernameChange, setAskedForUsernameChange } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      askedForUsernameChange: state.askedForUsernameChange,
      setAskedForUsernameChange: state.setAskedForUsernameChange,
    })),
  );

  const { openModal } = useModal(EModalType.CHANGE_USERNAME);
  const hasRunCheck = useRef(false);

  useEffect(() => {
    if (me && !hasRunCheck.current) {
      hasRunCheck.current = true;

      if (me.lastUsernameChange === null && !askedForUsernameChange) {
        const localStorageAsked = isBrowser()
          ? localStorage.getItem("askedForUsernameChange") === "true"
          : false;

        if (!localStorageAsked) {
          const timer = setTimeout(() => {
            openModal();
          }, 500);

          return () => clearTimeout(timer);
        } else {
          setAskedForUsernameChange(true);
        }
      }
    }
  }, [me, askedForUsernameChange, openModal, setAskedForUsernameChange]);
}
