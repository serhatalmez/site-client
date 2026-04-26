// import { Trans } from "@lingui/react/macro";
// import { useQuery } from "@tanstack/react-query";
// import { useState } from "react";
// import { useShallow } from "zustand/react/shallow";

// // import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
// import { useAppStore } from "@/features/app/store";
// import { getLeaderboards } from "@/features/leaderboard/domain";
// import type {
//   Leaderboard,
//   LeaderboardEntryForTable,
// } from "@/features/leaderboard/types";

// import { EModalType } from "@/features/modal/types";
// import { useModal } from "@/hooks/useModal";
// // import EventCard from "./event-card";

// export const CreatorLeaderboard = () => {
//   const [currentTab, setCurrentTab] = useState(0);
//   const leaderboardDetailsModal = useModal(EModalType.LEADERBOARD_DETAILS);
//   const { me } = useAppStore(
//     useShallow((state) => ({
//       me: state.me,
//     })),
//   );

//   const { data: leaderboardResponse } = useQuery({
//     queryKey: ["leaderboards"],
//     queryFn: getLeaderboards,
//   });

//   const leaderboards = leaderboardResponse?.data || [];

//   const handleLearnMoreClick = (leaderboard: Leaderboard) => {
//     leaderboardDetailsModal.openModal({ leaderboard });
//   };

//   return <div></div>;
// };
