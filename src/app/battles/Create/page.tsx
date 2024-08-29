"use client";

import { Button } from "@/components/Button";
import Image from "next/image";
import CreationCase from "@/app/battles/components/CreationCase/CreationCase";
import { IBattleCase } from "@/features/battles/types";
import { useEffect, useState } from "react";
import PlusIcon from "@/assets/icons/plus.svg";
import NormalIcon from "@/assets/icons/normal.svg";
import CursedIcon from "@/assets/icons/cursed.svg";
import GroupIcon from "@/assets/icons/group.svg";
import './page.scss';
import Toggle from "@/components/Toggle/Toggle";
import Link from "next/link";
import { useAppContext } from "@/contexts/AppContext";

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
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    const [selectedVersus, setSelectedVersus] = useState('1v1');
    const [selectedMode, setSelectedMode] = useState('Normal');
    const [privateBattle, setPrivateBattle] = useState(false);
    const [totalRounds, setTotalRounds] = useState(0);
    const [totalCost, setTotalCost] = useState(0);
    const [draggedCase, setDraggedCase] = useState<IBattleCase | null>(null);

    useEffect(() => {
        setTotalRounds(cases.reduce((acc, curr) => acc + (curr.amount ? curr.amount : 0), 0));
        setTotalCost(cases.reduce((acc, curr) => acc + (curr.amount && curr.price ? curr.price * curr.amount : 0), 0));
    }, [cases]);

    useEffect(() => {
        const draggedIndex = cases.findIndex((item, index) => item.id === draggedCase?.id);
        if (draggedIndex !== undefined && hoverIndex !== null) {
            setCases(prevCases => {
                const updatedCases = [...prevCases];
                const [movedCase] = updatedCases.splice(draggedIndex, 1);
                updatedCases.splice(hoverIndex, 0, movedCase);
                return updatedCases;
            });
        }
    }, [hoverIndex]);

    const updateAmount = (index: number, newAmount: number) => {
        setCases(prevCases => {
            const updatedCases = [...prevCases];
            updatedCases[index].amount = newAmount;
            return updatedCases;
        });
        if (newAmount === 0) {
            removeCase(index);
        }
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
    };

    const addCase = (newCrate: IBattleCase) => {
        setCases(prevCases => [
            ...prevCases,
            newCrate,
        ]);
    };

    const onDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        e.dataTransfer.setData("text/plain", index.toString());
        setDraggedCase(cases[index]);
    };

    const onDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        e.preventDefault();
        setHoverIndex(index);
    };

    const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDraggedCase(null);
    }

    return (
        <div className="create-battle">
            <div className="header">
                <Link href="/battles">
                    <Button>EXIT CREATION</Button>
                </Link>
                <div>
                    <span>
                        <span className="gradient-primary">
                            {totalRounds}
                        </span>
                        <span>ROUNDS</span>
                    </span>
                    <span>
                        <span className="gradient-primary">
                            <Image src="/assets/img/app/chips.svg" width={16} height={16} alt="coins" />
                            {totalCost.toFixed(2)}
                        </span>
                        <span>JOIN COST</span>
                    </span>
                    <Button type="primary">
                        Create Battle
                    </Button>
                </div>
            </div>
            <div className="settings">
                <table>
                    <tr className="tags">
                        <th><span>Players</span></th>
                        <th><span>Gamemode</span></th>
                        <th><span>Private Battle</span></th>
                    </tr>
                    <tr>
                        <th>
                            <div>
                                {gamemodeOptions.map(option => (
                                    <Button
                                        onClick={() => setSelectedVersus(option)}
                                        className={selectedVersus === option ? 'selected-versus' : ''}
                                    >
                                        {option}
                                    </Button>
                                ))}
                            </div>
                        </th>
                        <th>
                            <div>
                                {modeOptions.map(option => (
                                    <Button
                                        onClick={() => setSelectedMode(option.name)}
                                        className={selectedMode === option.name ? 'selected-mode' : ''}
                                    >
                                        <option.icon />
                                        {option.name}
                                    </Button>
                                ))}
                            </div>
                        </th>
                        <th>
                            <div>
                                <Toggle toggle={privateBattle} handleToggle={handleToggle} />
                            </div>
                        </th>
                    </tr>
                </table>
            </div>
            <div className="battle-cases">
                <div
                    className="add-case"
                    onClick={() =>
                        toggleModal("CaseSelector", "open", {
                            data: cases,
                            setData: setCases,
                            updateAmount,
                            removeCase,
                            addCase,
                        })
                    }
                >
                    <Button>
                        <PlusIcon />
                    </Button>
                    <span>Add Case</span>
                </div>
                {cases.map((battleCase, index) => (
                    <div
                        key={`cases-${index}`}
                        draggable
                        onDragStart={(e) => onDragStart(e, index)}
                        onDragOver={(e) => onDragOver(e, index)}
                        onDragEnter={onDragEnter}
                        onDragEnd={onDragEnd}
                        className={`draggable-case ${hoverIndex === index ? 'drag-over' : ''}`}
                    >
                        <CreationCase
                            image={battleCase.image}
                            amount={battleCase.amount}
                            name={battleCase.name}
                            price={battleCase.price}
                            type={battleCase.id === draggedCase?.id ? 'dragged' : ''}
                            updateAmount={(newAmount) => updateAmount(index, newAmount)}
                            removeCase={() => updateAmount(index, 0)}
                            addCase={addCase}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CreateBattle;
