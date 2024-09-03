"use client";

import { Modal } from "@/components/Modal";
import { useAppContext } from "@/contexts/AppContext";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CreationCase from "@/app/battles/components/CreationCase/CreationCase";
import './CaseSelector.scss';
import {Button} from "@/components/Button";
import Image from "next/image";

const CaseSelector = () => {
    const { openedModals, toggleModal, modalData } = useAppContext();
    const [cases, setCases] = useState([]);
    const [selectedCases, setSelectedCases] = useState([]);
    const [totalCost, setTotalCost] = useState(0);
    const [totalRounds, setTotalRounds] = useState(0);

    useEffect(() => {
        setCases([{
                id: "test-case-1",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 152.54,
                name: "Case 1",
            },
            {
                id: "test-case-2",
                name: "Case 2",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 123.5,
            },
            {
                id: "test-case-3",
                name: "Case 3",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-4",
                name: "Case 4",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-5",
                name: "Case 5",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-6",
                name: "Case 6",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-7",
                name: "Case 7",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-8",
                name: "Case 8",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-9",
                name: "Case 9",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            },
            {
                id: "test-case-10",
                name: "Case 10",
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66cf5c6e&is=66ce0aee&hm=89273efcd3378b3075533c8c9a428d46be56990a5d7e0082de173b2ed0127606&",
                price: 12.42,
            }
        ]);
    }, []);

    useEffect(() => {
        setSelectedCases(cases.filter(caseItem => caseItem.amount > 0));
    }, [cases]);

    useEffect(() => {
        if (modalData) {
            // update cases with amount from modalData by case id
            const newCases = cases.map(caseItem => {
                const modalCase = modalData.data.find(modalCase => modalCase.id === caseItem.id);
                return modalCase ? { ...caseItem, amount: modalCase.amount } : caseItem;
            });
            setCases(newCases);
        }
    }, [modalData]);


    useEffect(() => {
        if (modalData) {
            modalData.setData(selectedCases);
            setTotalCost(selectedCases.reduce((acc, curr) => acc + curr.price * curr.amount, 0));
            setTotalRounds(selectedCases.reduce((acc, curr) => acc + curr.amount, 0));
        }
    }, [selectedCases]);

    const updateAmount = (index, newAmount) => {
        setCases(prevCases => {
            const updatedCases = [...prevCases];
            updatedCases[index].amount = newAmount;
            return updatedCases;
        });
    }

    const addCase = (newCrate) => {
        // UPDATE CASE AMOUNT TO 1
        const updatedCases = [...cases];
        const caseIndex = updatedCases.findIndex(caseItem => caseItem.id === newCrate.id);
        updatedCases[caseIndex].amount = 1;
        setCases(updatedCases);
    }

    return (
        <Modal isOpen={openedModals["CaseSelector"] === true} onClose={() => toggleModal("CaseSelector", "close")} title={'Select your cases'}>
            <div className="create-battle-modal">
                <div
                    className="case-list"
                >
                    {cases.map((battleCase, index) => (
                        <motion.div
                            key={battleCase.id}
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
                                type={'modal'}
                                updateAmount={(newAmount) => updateAmount(index, newAmount)}
                                removeCase={() => updateAmount(index, 0)}
                                addCase={() => addCase(battleCase)}
                            />
                        </motion.div>
                    ))}
                </div>
                <div className="wrapper-bottom">
                    <div>
                        <span>
                            <span className="gradient-primary">
                                <Image src="/assets/img/app/chips.svg" width={16} height={16} alt="coins"/>
                                {totalCost.toFixed(2)}
                            </span>
                            <span>JOIN COST</span>
                        </span>
                        <span>
                            <span
                                className="gradient-primary"
                            >
                                {totalRounds}
                            </span>
                            <span>ROUNDS</span>
                        </span>
                    </div>
                    <div className="buttons">
                        <Button
                            onClick={() => {
                                setCases(cases.map(caseItem => ({ ...caseItem, amount: 0 })));
                            }}
                        >CLEAR SELECTION</Button>
                        <Button
                            type="primary"
                            onClick={() => toggleModal("CaseSelector", "close")}
                        >CONFIRM</Button>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export {CaseSelector};
