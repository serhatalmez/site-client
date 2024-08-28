"use client"
import { Button } from "@/components/Button";
import Image from "next/image";
import CreationCase from "@/app/battles/components/CreationCase/CreationCase";
import { IBattleCase, IBattleItems } from "@/features/battles/types";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import PlusIcon from "@/assets/icons/plus.svg";
import NormalIcon from "@/assets/icons/normal.svg";
import CursedIcon from "@/assets/icons/cursed.svg";
import GroupIcon from "@/assets/icons/group.svg";

import './page.scss';
import Toggle from "@/components/Toggle/Toggle";
import CountUp from "react-countup";
import Link from "next/link";
import {useAppContext} from "@/contexts/AppContext";

const gamemodeOptions = ['1v1', '1v1v1', '1v1v1v1', '2v2'];
const modeOptions = [{
    name: 'Normal',
    icon: NormalIcon,
}, {
    name: 'Cursed',
    icon: CursedIcon,
}, {
    name: 'Group',
    icon: GroupIcon,
}];


const CreateBattle = () => {
    const { toggleModal } = useAppContext();
    const [cases, setCases] = useState<IBattleCase[]>([]);

    const [selectedVersus, setSelectedVersus] = useState('1v1');
    const [selectedMode, setSelectedMode] = useState('Normal');
    const [privateBattle, setPrivateBattle] = useState(false);
    const [totalRounds, setTotalRounds] = useState(0);
    const [totalCost, setTotalCost] = useState(0);

    useEffect(() => {
        // setCases([
        //     {
        //         id: "test-case-1",
        //         image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
        //         amount: 2,
        //         price: 152.54,
        //         name: "Case 1",
        //     },
        //     {
        //         id: "test-case-2",
        //         name: "Case 2",
        //         image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
        //         amount: 2,
        //         price: 123.5,
        //     },
        //     {
        //         id: "test-case-3",
        //         name: "Case 3",
        //         image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
        //         amount: 5,
        //         price: 12.42,
        //     },
        // ]);
    }, []);

    const updateAmount = (index: number, newAmount: number) => {
        if (newAmount === 0) {
            removeCase(index);
            return
        }
        setCases(prevCases => {
            const updatedCases = [...prevCases];
            updatedCases[index].amount = newAmount;
            return updatedCases;
        });
    };

    const removeCase = (index: number) => {
        setCases(prevCases => {
            const updatedCases = [...prevCases];
            updatedCases.splice(index, 1);
            return updatedCases;
        });
    };


    const handleToggle = () => {
        setPrivateBattle(!privateBattle);
    }

    const addCase = (newCrate: IBattleCase) => {
        setCases(prevCases => [
            ...prevCases,
            newCrate,
        ]);
    }

    useEffect(() => {
        setTotalRounds(cases.reduce((acc, curr) => acc + curr.amount, 0));
        setTotalCost(cases.reduce((acc, curr) => acc + curr.price * curr.amount, 0));
    }, [cases]);

    return (
        <div className="create-battle">
            <div className="header">
                <Link href="/battles">
                <Button>EXIT CREATION</Button>
                </Link>
                <div>
                    <span>
                        <span
                            className="gradient-primary"
                        >
                            {totalRounds}
                        </span>
                        <span>ROUNDS</span>
                    </span>
                    <span>
                        <span className="gradient-primary">
                            <Image src="/assets/img/app/chips.svg" width={16} height={16} alt="coins" />
                            { totalCost.toFixed(2) }
                        </span>
                        <span>JOIN COST</span>
                    </span>
                    <Button type="primary"
                        onClick={() =>
                            toggleModal("CaseSelector", "open",
                                {data: cases, setData: setCases,  updateAmount, removeCase, addCase}
                            )
                        }
                    >
                        Create Battle
                    </Button>
                </div>
            </div>
            <div className="settings">
                <table>
                    <tr className="tags">
                        <th>
                            <span>Players</span>
                        </th>
                        <th>

                            <span>Gamemode</span>
                        </th>
                        <th>
                            <span>Private Battle</span>
                        </th>
                    </tr>
                    <tr>
                        <th>
                            <div>
                                {
                                    gamemodeOptions.map((option) => (
                                        <Button
                                            onClick={() => setSelectedVersus(option)}
                                            className={selectedVersus === option ? 'selected-versus' : ''}
                                        >{option}</Button>
                                    ))
                                }
                            </div>
                        </th>
                        <th>
                            <div>
                                {
                                    modeOptions.map((option) => (
                                        <Button
                                            onClick={() => setSelectedMode(option.name)}
                                            className={selectedMode === option.name ? 'selected-mode' : ''}
                                        ><option.icon />{option.name}</Button>
                                    ))
                                }
                            </div>
                        </th>
                        <th>
                            <div>
                                <Toggle toggle={privateBattle} handleToggle={handleToggle}/>
                            </div>
                        </th>
                    </tr>
                </table>
            </div>
            <div className="battle-cases">
                <div className="add-case"
                    onClick={() => {
                        setCases(prevCases => [
                            ...prevCases,
                            {
                                id: `test-case-${prevCases.length + 1}`,
                                name: `Case ${prevCases.length + 1}`,
                                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                                amount: 1,
                                price: 124,
                            },
                        ]);
                    }}
                >
                    <Button>
                        <PlusIcon />
                    </Button>
                    <span>Add Case</span>
                </div>

                    {cases.map((battleCase, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <CreationCase
                                image={battleCase.image}
                                amount={battleCase.amount}
                                name={`Case ${index + 1}`}
                                price={battleCase.price}
                                updateAmount={(newAmount) => updateAmount(index, newAmount)}
                                removeCase={() => removeCase(index)}
                            />
                        </motion.div>
                    ))}
            </div>
        </div>
    );
};

export default CreateBattle;
