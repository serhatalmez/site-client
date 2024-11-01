import React, {useEffect, useMemo} from "react";
import Image from "next/image";
import { ICase } from "@/features/battles/types";
// import "@/app/battles/components/Cases/Cases.scss";
import { motion } from "framer-motion";
import {EModalType} from "@/contexts/ModalContext/constants";
import {useModalContext} from "@/contexts/ModalContext";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
    const { toggleModal } = useModalContext();

    let cumulativeIndex = 0
    useEffect(() => {
        console.log(cases);
    }, [cases]);

    const viewCase = (crate: ICase) => {
        // console.log(crate);
        toggleModal(EModalType.CASE_INSPECTOR, "open", { 
          crate, 
          previous: "BATTLE"
        });
    }

    return (
        <div className="relative flex h-24 gap-0.5 w-full max-w-[500px]">
            {selector && (
                <div
                    className="selector"
                    style={{
                        transform: `translateX(${currentRound < 3 ? (84 + 1) * currentRound : 270}px)`,
                    }}
                ></div>
            )}
            <div className="relative flex w-full h-full overflow-hidden" >
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: currentRound > 2 ? -86 * (currentRound - 2) : 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex absolute gap-0.5"
                >
                    {cases && cases.map((battleCase, index) => {
                        const caseElements = Array.from({ length: battleCase.amount ?? 0 }).map((_, subIndex) => {
                            const isActive = cumulativeIndex + subIndex === currentRound;

                            return (
                                <div
                                    className={`flex items-center justify-center w-20 h-20 ${isActive ? "active" : ""}`}
                                    key={`case-${index}-${subIndex}`}
                                    onClick={() => viewCase(battleCase)}
                                >
                                    <Image
                                        src={battleCase.imageUrl}
                                        className="case-image"
                                        alt="Cases"
                                        width={72}
                                        height={72}
                                    />
                                    <svg
                                        width="56"
                                        height="62"
                                        viewBox="0 0 56 62"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M27.1235 0.217634C27.6441 -0.0725445 28.2796 -0.0725445 28.8002 0.217634L55.0516 14.8509C55.5889 15.1504 55.9221 15.7133 55.9237 16.3244L56 45.4404C56.0016 46.0521 55.6707 46.6173 55.134 46.9193L28.7304 61.7789C28.2047 62.0748 27.5605 62.0736 27.0359 61.7758L0.860628 46.9162C0.328494 46.6141 0.00021501 46.0527 0.000210626 45.4448L0 16.3288C-4.4857e-06 15.7162 0.333383 15.1512 0.872075 14.8509L27.1235 0.217634ZM3.42084 17.3206L3.42104 44.4619L27.8896 58.3526L52.5766 44.4591L52.5054 17.3221L27.9618 3.64078L3.42084 17.3206Z"
                                            fill="#2C2B44"
                                        />
                                        <path
                                            d="M27.9758 11L11.0002 20.9869L11 40.8582L27.9264 51L45 40.8582L44.9509 20.9869L27.9758 11ZM27.9343 19.4782L37.8101 25.2889L37.836 36.8498L27.9029 42.75L18.0554 36.8498L18.0586 25.2889L27.9343 19.4782Z"
                                            fill="#2C2B44"
                                        />
                                    </svg>
                                </div>

                            )
                        });


                        cumulativeIndex += battleCase.amount ?? 0;
                        return caseElements;
                    })}
                </motion.div>
            </div>
            <div className="cases-amount">
                <span className="gradient-primary">
                    {currentRound + 1}/{cases && cases.reduce((acc, curr) => acc + (curr.amount ?? 0), 0)}
                </span>
                <Image
                    src="/assets/img/games/battles/polygon.svg"
                    alt="polygon"
                    width={58}
                    height={32}
                />
            </div>
        </div>
    );
};

interface ICasesProps {
    cases: ICase[];
    currentRound: number;
    selector: boolean;
}

export { Cases };
