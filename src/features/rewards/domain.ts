import { api } from "@/config/api";

// router.post('/rake-case/redeem')

// const rakeCaseRedeem = async (id: string) => {
//     return (
//         await api.post("rake-case/redeem", { id})
//     ).data;
// }

const rakeCaseRedeemableAmount = async () => {
    return (
        await api.get("rewards/rake-case/redeemable-amount")
    ).data;
}


// const rankCaseRedeem = async (id: number) => {
//     return (
//         await api.post("rank-case/redeem", { id})
//     ).data;
// }
//
// const rankCaseCaseInfo = async (id: number) => {
//     return (
//         await api.get("rank-case/case-info/" + id)
//     ).data;
// }

export { rakeCaseRedeemableAmount };

