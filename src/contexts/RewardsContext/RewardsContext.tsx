import {createContext, useCallback, ReactNode, useContext} from "react";
import { rakeCaseRedeem, rakeCaseRedeemableAmount, rankCaseCaseInfo, rankCaseRedeem } from "@/features/rewards/domain";
import { IRewardsContext } from "@/contexts/RewardsContext/types";
import {IRainContext} from "@/contexts/RainContext/types";
import {RainContext} from "@/contexts/RainContext/RainContext";


// Create the context with a default value of undefined
const RewardsContext = createContext<IRewardsContext | undefined>(undefined);

const RewardsContextProvider = ({ children }: { children: ReactNode }) => {
    // const onRakeCaseRedeem = (id: string) => {
    //     rakeCaseRedeem(id).then(r => { console.log(r); });
    // };
    //
    // const onRankCaseRedeem = (id: number) => {
    //     rankCaseRedeem(id).then(r => { console.log(r); });
    // };
    //
    // const onRakeCaseRedeemableAmount = (id: string) => {
    //     rakeCaseRedeemableAmount(id).then(r => { console.log(r); });
    // };
    //
    // const onRankCaseCaseInfo = (id: number) => {
    //     rankCaseCaseInfo(id).then(r => { console.log(r); });
    // };

    // const onRakeCaseRedeem = useCallback((id: string) => {
    //     rakeCaseRedeem(id).then(r => { console.log(r); });
    // }, []);
    //
    // const onRankCaseRedeem = useCallback((id: number) => {
    //     rankCaseRedeem(id).then(r => { console.log(r); });
    // }, []);
    //
    // const onRakeCaseRedeemableAmount = useCallback((id: string) => {
    //     rakeCaseRedeemableAmount(id).then(r => { console.log(r); });
    // }, []);
    //
    // const onRankCaseCaseInfo = useCallback((id: number) => {
    //     rankCaseCaseInfo(id).then(r => { console.log(r); });
    // }, []);


    // const onRakeCaseRedeemableAmount = useCallback((id: string) => {
    //     rakeCaseRedeemableAmount(id).then(r => { console.log(r); });
    // });
    const onRakeCaseRedeemableAmount = useCallback(() => {
        rakeCaseRedeemableAmount().then(r => { return r; });
    }, []);

    return (
        <RewardsContext.Provider
            value={{
                // onRakeCaseRedeem,
                // onRankCaseRedeem,
                onRakeCaseRedeemableAmount,
                // onRankCaseCaseInfo

            }}
        >
            {children}
        </RewardsContext.Provider>
    );
};

const useRewardsContext = () => {
    return useContext(RewardsContext) as Required<IRewardsContext>;
};

export { RewardsContext, RewardsContextProvider, useRewardsContext };
