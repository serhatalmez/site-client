"use client";

import { useRef } from "react";

import { useAppStore } from "@/features/app/store";
import type { IUser } from "@/features/user/types";

export const UserHydrator = ({ user }: { user: IUser | null }) => {
    const initialized = useRef(false);

    if (!initialized.current) {
        useAppStore.setState({ me: user, isSiteLoading: false });
        initialized.current = true;
    }

    return null;
};
