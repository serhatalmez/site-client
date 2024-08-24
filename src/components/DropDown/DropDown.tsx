"use client";

import React, { useState } from 'react';
import { Button } from "@/components/Button/Button";
import './DropDown.scss';
import { motion } from 'framer-motion';

interface DropDownProps {
    placeholder: string;
    options: string[];
    children: React.ReactNode;
    onOptionSelected: (option: string) => void; // New prop for handling selection
};

const DropDown: React.FC<DropDownProps> = ({ placeholder, options, children, onOptionSelected }) => {
    const [active, setActive] = useState(false);

    const handleOptionClick = (option: string) => {
        onOptionSelected(option);
        setActive(false);
    };

    return (
        <div className={`scoped-dropdown-class ${active ? 'active' : ''}`}>
            <span>{placeholder}</span>
            <Button onClick={() => setActive(!active)}>
                {children}
            </Button>
            {active && (
                <motion.div
                    className="options"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                    {options.map((option, index) => (
                        <div key={`option-${index}`} className="option" onClick={() => handleOptionClick(option)}>
                            {option}
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default DropDown;
