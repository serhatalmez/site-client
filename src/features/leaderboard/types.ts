// import type { MinUser } from "@/features/user/types";
// import type { LevelInfo } from "@/types/level";

// type EventVariant = "DAILY" | "WEEKLY" | "CUSTOM";

// interface LeaderboardEntry {
//   totalWager: number;
//   totalPoints: number;
//   user: MinUser & { placeholder?: boolean };
//   rank: number;
// }

// interface LeaderboardRaffleEntry {
//   tickets: number;
//   totalWager: number;
//   user: MinUser & { placeholder?: boolean };
// }

// interface LeaderboardEntryForTable
//   extends LeaderboardEntry, LeaderboardRaffleEntry {
//   rank: number;
//   prize: number;
// }

// export interface LeaderboardStore {
//   leaderboards: Leaderboard[];
// }

// interface Leaderboard {
//   id: string;
//   entries: LeaderboardEntry[];
//   ownEntry: {
//     totalWager: number;
//     totalPOints: number;
//     rank: number;
//   } | null;
//   endDate: string;
//   prizeDistribution: number[];
//   name: string;
//   type: EventVariant;
//   metadata: {
//     owner?: MinUser;
//   };
// }

// interface LeaderboardMinDetails {
//   endDate: string;
//   prizeDistribution: number[];
//   name: string;
// }

// interface LeaderboardRaffleMinDetails {
//   endDate: string;
//   prize: number;
// }

// interface LeaderboardRaffle {
//   serverSeed: string;
//   publicSeed: string;
//   entries: LeaderboardRaffleEntry[];
//   prize: number;
// }

// interface IParticipant {
//   totalAmount: string;
//   user: MinUser;
// }

// interface CreatorLeaderboard {
//   users: IParticipant[];
//   start: string;
//   end: string;
//   size: number;
//   description: string;
//   prizeDistribution: number[];
//   totalSize: number;
//   affiliate: MinUser;
// }

// interface TicketInfo {
//   tickets: number;
//   amountWagered: number;
//   position: number | null;
//   serverSeed: string;
//   endDate: string;
//   prize: number;
// }

// export type {
//   CreatorLeaderboard,
//   EventVariant,
//   IParticipant,
//   Leaderboard,
//   LeaderboardEntry,
//   LeaderboardEntryForTable,
//   LeaderboardMinDetails,
//   LeaderboardRaffle,
//   LeaderboardRaffleEntry,
//   LeaderboardRaffleMinDetails,
//   TicketInfo,
// };
