"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";

import { useModal } from "./useModal";

/**
 * Hook to automatically show username change modal if user hasn't changed username yet
 * and hasn't been asked before
 */
export function useUsernameChangeCheck() {
  const { me, askedForUsernameChange, setAskedForUsernameChange } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      askedForUsernameChange: state.askedForUsernameChange,
      setAskedForUsernameChange: state.setAskedForUsernameChange,
    })),
  );

  const { openModal } = useModal(EModalType.CHANGE_USERNAME);

  useEffect(() => {
    if (me && me.lastUsernameChange === null && !askedForUsernameChange) {
      const localStorageAsked =
        typeof window !== "undefined"
          ? localStorage.getItem("askedForUsernameChange") === "true"
          : false;

      if (!localStorageAsked) {
        const timer = setTimeout(() => {
          openModal();
          setAskedForUsernameChange(true);
        }, 500);

        return () => clearTimeout(timer);
      } else {
        setAskedForUsernameChange(true);
      }
    }
  }, [me, askedForUsernameChange, openModal, setAskedForUsernameChange]);
}
