// import type { GameHistory } from "@/app/provably-fair/page";
// import type { SeedPair } from "@/app/provably-fair/types/provably";
// import { api } from "@/config/api";
// import type { APIResponse } from "@/types/api";

// const getBattleHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/case-battles/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// const getCaseHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/case-openings/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// const getMinesHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/mines/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// const getRouletteHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/roulette/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// const getUpgraderHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/upgrader/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// const getClientSeedPair = async () => {
//   return (await api.get<APIResponse<SeedPair>>("/fairness/seed-pair")).data;
// };

// const patchClientSeed = async (clientSeed: string) => {
//   return (
//     await api.patch<APIResponse<SeedPair>>("/fairness/seed-pair", {
//       clientSeed,
//     })
//   ).data;
// };

// const getDiceHistory = async (page: number, limit: number) => {
//   return (
//     await api.get<APIResponse<GameHistory>>("/fairness/dice/history", {
//       params: { page, limit },
//     })
//   ).data;
// };

// export {
//   getBattleHistory,
//   getCaseHistory,
//   getClientSeedPair,
//   getMinesHistory,
//   getRouletteHistory,
//   getUpgraderHistory,
//   patchClientSeed,
//   getDiceHistory,
// };
