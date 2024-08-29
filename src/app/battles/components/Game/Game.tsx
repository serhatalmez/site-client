"use client"

import {IBattleGame, IBattleItems, IBattleUser} from "@/features/battles/types";
import './Game.scss';
import React, {useEffect, useState} from "react";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import Image from "next/image";

const Game: React.FC<IBattleGame> = ({ id, users, crate, state, mode, slots }) => {
    const [userItems, setUserItems] = useState<{ [key: string]: IBattleItems[] }>({});

    useEffect(() => {
        const generateItemsForUsers = () => {
            const itemsForUsers: { [key: string]: IBattleItems[] } = {};

            // Check if crate and crate.items exist before accessing length
            if (crate?.items?.length) {
                users.forEach(user => {
                    if (user.display_name)
                    itemsForUsers[user.display_name] = Array.from({ length: 40 }, () => (
                        crate.items![Math.floor(Math.random() * crate.items!.length)]
                    ));
                });
            }

            setUserItems(itemsForUsers);
        };

        generateItemsForUsers();
    }, [users, crate]);

    return (
        <div className={`battle-game mode-${mode}`}>
            {
                users && Array.from({ length: slots }, (_, index) => {
                    const user = users[index] ? users[index] : undefined;

                    return (
                        <React.Fragment key={`spinner-${index}`}>
                            <Spinner
                                items={user?.display_name ? userItems[user?.display_name] as IBattleItems[] : []}
                                winning_item={user?.winning_item as IBattleItems}
                                user={user as IBattleUser} total_won={user?.total_won as string}
                            />
                        </React.Fragment>
                    )
                })
            }
            <Image src={`/assets/img/games/battles/spinner-seperator-${mode === '2v2' ? 5 : slots}.png`} alt="Seperator" className="spinner-seperator" width={327} height={327}/>
        </div>
    );
}

export default Game;
