"use client";

import { Modal } from "@/components/Modal";
import { useAppContext } from "@/contexts/AppContext";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CreationCase from "@/app/battles/components/CreationCase/CreationCase";

const CaseSelector = () => {
    const { openedModals, toggleModal, modalData } = useAppContext();
    const [cases, setCases] = useState([]);
    const [selectedCases, setSelectedCases] = useState([]);

    const [formattedCases, setFormattedCases] = useState([]);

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
        ]);
    }, []);

    useEffect(() => {
        // if (modalData && modalData.data) {
        //     const newFormattedCases = cases.map(caseItem => {
        //         const modalCase = modalData.data.find(modalCase => modalCase.id === caseItem.id);
        //         return modalCase ? { ...caseItem, ...modalCase } : caseItem;
        //     });
        //     setFormattedCases(newFormattedCases);
        // }
        if (modalData && modalData.data) {
            const newFormattedCases = cases.map(caseItem => {
                const modalCase = modalData.data.find(modalCase => modalCase.id === caseItem.id);
                return modalCase ? { ...caseItem, ...modalCase } : caseItem;
            });
            setFormattedCases(newFormattedCases);
            // modalData.setData(cases);
        }
    }, [cases, modalData]);

    // const updateAmount = (index, newAmount) => {
    //     setCases(prevCases => {
    //         const updatedCases = [...prevCases];
    //         updatedCases[index].amount = newAmount;
    //         return updatedCases;
    //     });
    //     modalData.updateAmount(index, newAmount);
    // };

    return (
        <Modal isOpen={openedModals["CaseSelector"] === true} onClose={() => toggleModal("CaseSelector", "close")}>
            {formattedCases.map((battleCase, index) => (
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
                        type={battleCase.amount <= 0 ? 'add' : ''}
                        // updateAmount={(newAmount) => updateAmount(index, newAmount)}
                        removeCase={() => modalData.removeCase(index)}
                        addCase={() => modalData.addCase(battleCase)}
                    />
                </motion.div>
            ))}
        </Modal>
    );
};

export { CaseSelector };
