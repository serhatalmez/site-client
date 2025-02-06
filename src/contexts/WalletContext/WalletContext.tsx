// /* eslint-disable react-hooks/exhaustive-deps */

// "use client";

// import { createContext, useContext, useEffect, useState } from "react";

// import type {
//   ICryptoAddress,
//   IRequiredWager,
//   IWalletContextProps,
//   IWalletMethods,
// } from "@/contexts/WalletContext/types";
// import { EWithdrawSpeed } from "@/contexts/WalletContext/types";
// import { makeSkinsbackDeposit as makeSkinsbackDepositDomain } from "@/features/skinsback/domains";
// import type { SkinsbackGame } from "@/features/skinsback/types";
// import {
//   getCryptoAddressForMethod as getCryptoAddressForMethodDomain,
//   getEstimatedFee as getEstimatedFeeDomain,
//   getMethods,
//   getRequiredWager as getRequiredWagerDomain,
//   makeCryptoWithdraw as makeCryptoWithdrawDomain,
// } from "@/features/wallet/domain";

// const WalletContext = createContext<IWalletContextProps | null>(null);

// const WalletContextProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [methods, setMethods] = useState<IWalletMethods[]>([]);

//   const getCryptoAddressForMethod = async (
//     method: IWalletMethods,
//   ): Promise<ICryptoAddress> => {
//     const response = await getCryptoAddressForMethodDomain(method);
//     return {
//       address: response.data.address,
//       qrCode: response.data.qrCode,
//     };
//   };

//   const getEstimatedFee = async (key: string) => {
//     const response = await getEstimatedFeeDomain(key);

//     const fees: Record<EWithdrawSpeed, number> = {
//       [EWithdrawSpeed.FAST]: response.data.HIGH,
//       [EWithdrawSpeed.NORMAL]: response.data.MEDIUM,
//       [EWithdrawSpeed.SLOW]: response.data.LOW,
//     };

//     return fees;
//   };

//   const makeSkinsbackDeposit = async (methodKey: SkinsbackGame) => {
//     const response = await makeSkinsbackDepositDomain(methodKey);
//     return {
//       success: response.success,
//       data: {
//         url: response.data.url,
//       },
//     };
//   };

//   const makeCryptoWithdraw = async (
//     method: IWalletMethods,
//     amount: number,
//     address: string,
//     feeLevel: EWithdrawSpeed,
//   ) => {
//     const response = await makeCryptoWithdrawDomain(
//       method,
//       amount,
//       address,
//       feeLevel,
//     );
//     return {
//       success: response.success,
//     };
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       const { data } = await getMethods();
//       setMethods(data.reverse());
//     };

//     fetchData();
//   }, []);

//   const getRequiredWager = async (): Promise<IRequiredWager> => {
//     const response = await getRequiredWagerDomain();
//     return {
//       wagered: response.data.wagered,
//       wagerToWithdraw: response.data.wagerToWithdraw,
//     };
//   };

//   return (
//     <WalletContext.Provider
//       value={{
//         methods,
//         getCryptoAddressForMethod,
//         makeSkinsbackDeposit,
//         getEstimatedFee,
//         makeCryptoWithdraw,
//         getRequiredWager,
//       }}
//     >
//       {children}
//     </WalletContext.Provider>
//   );
// };

// const useWalletContext = () => {
//   return useContext(WalletContext) as Required<IWalletContextProps>;
// };

// export { useWalletContext, WalletContext, WalletContextProvider };
