 "use client"

import { IBattleCase } from "@/features/battles/types";
import { Button } from "@/components/Button";
import Image from "next/image";

import XIcon from "@/assets/icons/x.svg";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";

import "./CreationCase.scss";
 import {useEffect} from "react";

const CreationCase: React.FC<IBattleCase & { updateAmount: (newAmount: number) => void, addCase: (newCrate: any) => void,  removeCase: () => void, type?: string }> = ({ image, amount, price, name, updateAmount, removeCase, addCase, type }) => {

    useEffect(() => {
        console.log(type)
    }, [type]);
    return (
        <div className={`creation-case ${type && amount && amount > 0 ? type : ''}`} >
            {
                amount && amount > 0 && (
                    <Button
                        className="close-btn"
                        onClick={removeCase}
                    >
                        <XIcon />
                    </Button>
                )
            }
            <div className="images">
                <Image className="case-image" src={image} alt="Cases" width={240} height={145} draggable={false}/>
                <Image src="/assets/img/games/battles/case-creation-logo.svg" alt="case creation logo" width={98} height={108}/>
            </div>

            <div className="case-info">
                <span>{name}</span>
                <span className="gradient-primary price">
                    <Image src="/assets/img/app/chips.svg" alt="chips" width={16} height={16} draggable={false}/>
                    {price}
                </span>
            </div>
            <div className={`case-amount ${amount && amount > 0 ? '' : 'add'}-case`}>
                {
                     amount === undefined || amount <= 0 ? (
                        <Button
                            type="primary"
                            onClick={() => {
                                addCase({ image, amount, price, name });
                            }}
                        >ADD CASE</Button>
                    ) : (
                        <>
                            <Button
                                onClick={() => {
                                    updateAmount(amount !== 0 ? amount - 1 : 0);
                                }}
                            >
                                <MinusIcon />
                            </Button>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => {
                                    const newAmount = parseInt(e.target.value, 10);
                                    updateAmount(newAmount);
                                }}
                            />
                            <Button
                                onClick={() => {
                                    updateAmount(amount + 1);
                                }}
                            >
                                <PlusIcon />
                            </Button>
                        </>
                    )
                }
            </div>
        </div>
    );
};

export default CreationCase;
