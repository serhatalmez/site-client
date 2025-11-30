"use client";

import { useRef, useEffect } from "react";

import { useAppStore } from "@/features/app/store";
import type { IUser } from "@/features/user/types";

export const UserHydrator = ({ user }: { user: IUser | null }) => {
    const initialized = useRef(false);

    useEffect(() => {
        if (!initialized.current) {
            useAppStore.setState({ me: user, isSiteLoading: false });
            initialized.current = true;
        }
    }, [user]);

    return null;
};
