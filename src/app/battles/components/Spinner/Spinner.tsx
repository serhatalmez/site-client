"use client";
import React, { useEffect, useState } from "react";
import { IBattleItems, IBattleUser } from "@/features/battles/types";
import "@/app/battles/components/Spinner/Spinner.scss";
import { motion, useAnimation } from "framer-motion";
import Avatar from "@/app/battles/components/Avatar/Avatar";

type ISpinnerProps = {
    items?: IBattleItems[];
    winning_item?: IBattleItems;
    user?: IBattleUser;
    total_won?: number;
};

const activateItems = 20;
const gap = 24;

const Spinner: React.FC<ISpinnerProps> = ({ items, winning_item, user }) => {
    const controls = useAnimation();
    const [currentTile, setCurrentTile] = useState<number | null>(null);
    const [lastTile, setLastTile] = useState<number | null>(null);
    const [winningItem, setWinningItem] = useState<IBattleItems | null>(null);


    const spin = (result) => {
        controls.start({
            x: -(((172 + gap) * 35) + 86 + Math.floor(Math.random() * (172 + gap)) - (86 + gap)),
            transition: {
                duration: 6,
                ease: [.17,.67,.49,.94],
                onUpdate: (update) => {
                    const newTile = Math.floor(Math.abs(update.toString().replace('-', '')) / (172 + gap));

                    if (newTile !== currentTile) {
                        // Update the current and last tiles
                        if (currentTile > activateItems) {
                            setLastTile(currentTile);
                        }
                        setCurrentTile(newTile);
                    }
                },
                onComplete: () => {// Make sure the last tile is set
                    setCurrentTile(35);


                    setTimeout(() => {
                        if (items) {
                            setWinningItem(items[35]);
                        }
                    }, 200);

                    controls.start({
                        x: -(((172 + gap) * 35) + 86),
                        transition: {
                            duration: 0.3,
                            type: 'spring',
                            mass: 0.5,
                            onComplete: () => {
                                if (items) {
                                    console.log('Winning Item:', items[35]);
                                }
                            }
                        },
                    });
                },
            },
        });
    };

    useEffect(() => {
        setTimeout(() => {
            spin(winning_item);
        }, 1000);
    }, [items, winning_item]);

    useEffect(() => {
        console.log('Current Tile:', currentTile);
    }, [currentTile]);

    return (
        <div className="spinner">
            {
                user && (
                    <Avatar avatar={user.avatar} display_name={user.display_name} won={user.total_won?.toString() as string} />
                )
            }
            <div className="spinner-mask">
                {
                    user && (
                        <motion.div
                            className="spinner-tape"
                            animate={controls}
                            initial={{ x: -1806 }}
                        >
                            {items &&
                                items.map((item, index) => (
                                    <div
                                        key={`spinner-item-${index}`}
                                        className={`
                                            spinner-item 
                                            ${(currentTile === index && index > activateItems) ? 'scale-up' : ''}
                                            ${(lastTile === index && index > activateItems) ? 'scale-down' : ''}
                                            ${winningItem && index === 35 ? 'winning-item' : ''}
                                        `}
                                    >
                                        <img src={item.image} alt={item.name} className="item-img"/>
                                        <img src="/assets/img/games/battles/icon.svg" alt={item.name} className="icon"/>
                                        {
                                            winningItem && index === 35 && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 1.2, y: 70 }}
                                                    animate={{ opacity: 1, y: 60, scale: 1   }}
                                                    transition={{ delay: 0.1 }}
                                                >
                                                    <span>{winningItem.name}</span>
                                                    <span className="cost gradient-primary"><img src="/assets/img/app/chips.svg" />{winningItem.price}</span>
                                                </motion.div>
                                            )
                                        }
                                    </div>
                                ))}
                        </motion.div>
                    )
                }
            </div>
            {/*<img src="/assets/img/games/battles/icon.svg" alt="Spinner Icon" className="icon" />*/}
            <img src="/assets/img/games/battles/spinner-highlight.png" alt="Spinner Highlight" className="spinner-highlight" />

        </div>
    );
};

export default Spinner;
