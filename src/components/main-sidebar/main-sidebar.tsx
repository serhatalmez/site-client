"use client";

import type { DailyCaseRiskType } from "@/features/battles/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import {
  transformDailyCaseAPIForModal,
  transformRankCaseForModal,
} from "@/utils/rewards-data-transform";
import { useMutation } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { Sidebar, SidebarContent } from "../ui/sidebar";
import { TransitionPanel } from "../transition-panel";
import { InnerSidebarOpen } from "./inner-sidebar-open";
import { InnerSidebarCollapsed } from "./inner-sidebar-collapsed";
import {
  fetchDailyCaseForUser,
  fetchRankcaseForUser,
} from "@/features/rewards/domain";

export function AppSidebar() {
  const { me, sidebarStates } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      sidebarStates: state.sidebarStates,
    })),
  );

  const pathname = usePathname();
  const { isDesktop } = useDeviceSize();
  const open = useMemo(() => sidebarStates.main, [sidebarStates.main]);
  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  // Mutations for reward cases
  const claimDailyCaseMutation = useMutation({
    mutationFn: (riskType: DailyCaseRiskType) =>
      fetchDailyCaseForUser(riskType),
    onSuccess: (data, riskType) => {
      if (data?.success && data.data) {
        inspectRewardCaseModal.openModal(
          transformDailyCaseAPIForModal(data.data, riskType, false),
        );
      }
    },
  });

  const rankCaseViewMutation = useMutation({
    mutationFn: (params: { caseId: number; keysAmount: number }) =>
      fetchRankcaseForUser(params.caseId),
    onSuccess: (data, params) => {
      if (data?.success && data.data) {
        inspectRewardCaseModal.openModal(
          transformRankCaseForModal(
            data.data,
            {
              case: data.data.case,
              timer: 0,
              keysAmount: params.keysAmount,
            },
            data.data.case.name,
            false,
          ),
        );
      }
    },
  });

  function toggleSidebar(bool?: boolean) {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        main: bool !== undefined ? bool : !state.sidebarStates.main,
      },
    }));
  }

  useEffect(() => {
    toggleSidebar(isDesktop);
  }, [isDesktop]);

  return (
    <div
      className="overflow-hidden"
      style={
        {
          "--sidebar-width": "var(--sidebar-open-width)",
        } as React.CSSProperties
      }
    >
      <Sidebar
        className=" bg-dark-3"
        collapsible="icon"
        open={open}
        setOpen={(toggle) => toggleSidebar(toggle)}
        side="left"
      >
        <SidebarContent className="overflow-x-hidden p-0">
          <TransitionPanel
            activeIndex={open ? 0 : 1}
            variants={{
              enter: (open: boolean) => ({
                opacity: 0,
                x: open ? 20 : -20,
                transition: {
                  ease: "easeOut",
                },
              }),
              center: {
                opacity: 1,
                x: 0,
                transition: { delay: 0.2 },
              },
              exit: (open: boolean) => ({
                opacity: 0,
                x: open ? -20 : 20,
                transition: !open
                  ? { delay: 0.1 }
                  : { delay: 0, duration: 0.1 },
              }),
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            custom={open}
          >
            <InnerSidebarOpen
              pathname={pathname}
              useAlternative={pathname === "/play"}
              onDailyClaimMutation={(riskType) =>
                claimDailyCaseMutation.mutate(riskType)
              }
              onRankCaseViewMutation={(caseId, keysAmount) =>
                rankCaseViewMutation.mutate({ caseId, keysAmount })
              }
              onToggleSidebar={() => toggleSidebar()}
            />
            <InnerSidebarCollapsed
              pathname={pathname}
              useAlternative={pathname === "/play"}
              onRewardsClick={() =>
                useAppStore.setState((state) => ({
                  sidebarStates: {
                    ...state.sidebarStates,
                    main: true,
                  },
                }))
              }
              onToggleSidebar={() => toggleSidebar()}
            />
          </TransitionPanel>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
