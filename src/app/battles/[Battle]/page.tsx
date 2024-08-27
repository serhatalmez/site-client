"use client";

import {IBattleCase, IBattleItems, IBattleUser, IBattleVersus} from "@/features/battles/types";
import React, {useEffect, useState} from "react";
import Game from "@/app/battles/components/Game/Game";
import './page.scss';
import {Button} from "@/components/Button";
import Cases from "@/app/battles/components/Cases/Cases";
import Drops from "@/app/battles/components/Drops/Drops";
import Link from "next/link";

const Battle = () => {
    const [state, setState] = useState<string>('PREPARATION');
    const [slots, setSlots] = useState<number>(0);
    const [battle, setBattle] = useState({
        id: '1242',
        cases: [
            {
                id: "test-case-1", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66ca166e&is=66c8c4ee&hm=6e9089955dfc647233bcda48349e3dde47528b07e733ceaa1b7196f4069e103d&",
                amount: 2,
                items: [
                    {
                        name: "AWP | Chrome Cannon",
                        price: 1234,
                        image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    },
                    {
                        name: "AWP | Chrome Cannon",
                        price: 1234,
                        image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO7wIHahMj2P7rSnVRd59FkmdbN_Iv9nBrg8hdram6gJoGRdAE_ZVqC_FS2l-68gcW06ZibnCNj7Cgk4X2Olh3hn1gSOQ4iuyOq/512fx384f"
                    }
                ] as IBattleItems[]
            },
            {
                id: "test-case-2", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968106360176670/sphinx.png?ex=66ca166f&is=66c8c4ef&hm=cf34e2801ca3fc7d4fb00601983229cc77389ceb1aef1a8c00190efca4cebf4a&",
                amount: 2,
                items: [
                    {
                        name: "AWP | Chrome Cannon",
                        price: 1234,
                        image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    }
                ]
            },
            {
                id: "test-case-1", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968106964291624/stealth.png?ex=66ca166f&is=66c8c4ef&hm=364e249dd892b75180c33ba9921d4db479bb5a341f86c3c9589cbc7426826180&",
                amount: 2,
                items: [
                    {
                        name: "AWP | Chrome Cannon",
                        price: 1234,
                        image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    }
                ]
            },
        ],
        users: [
            {
                avatar: "https://avatars.akamai.steamstatic.com/341cf901df802910ed5fefc955e1dde543239c1b_full.jpg",
                display_name: "Loopy", // Assuming display_name and xp should be provided
                xp: 0,
                winning_item: {
                    name: "Chrome Cannon",
                    image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    price: 1234,
                },
                total_won: 346,
                drops: [
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    },
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    }
                ]
            },
            {
                avatar: "https://avatars.akamai.steamstatic.com/341cf901df802910ed5fefc955e1dde543239c1b_full.jpg",
                display_name: "Dogu",
                xp: 0,
                winning_item: {
                    name: "Chrome Cannon",
                    image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    price: 1234,
                },
                total_won: 3464,
                drops: [
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    },
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    }
                ]

            },
            {
                avatar: "https://avatars.akamai.steamstatic.com/341cf901df802910ed5fefc955e1dde543239c1b_full.jpg",
                display_name: "Caesar",
                xp: 0,
                winning_item: {
                    name: "Chrome Cannon",
                    image: "https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f",
                    price: 1234,
                },
                total_won: 34646,
                drops: [
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    },
                    {
                        image: 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAZ3w8zcdDBS6c6zkL-HnvD8J_XTxW0Bu5Vy0-iYp9Xx0Vex_UA9aj2iIdPHewM9MljXr1Lqwuvn1Mftot2XnrCoW5Yv/512fx384f',
                        name: 'AWP | Chrome Cannon',
                        price: 1234,
                    }
                ]
            },
        ] as IBattleUser[],
        mode: 'normal',
        versus: '1v1v1',
        joinCost: 100,
        currentCase: 0,
        total_rounds: 3,

    });

    // Format versus for grid layout
    useEffect(() => {
        const newSlots = battle.versus === '1v1v1' ? 3 : battle.versus === '1v1' ? 2 : battle.versus === '1v1v1v1' ? 4 : battle.versus === '2v2' ? 4 : 2;
        setSlots(newSlots);
    }, []);

    return (
        <div className="battle">
            <div className="header">
                <div className="left">
                    <Link href={'/battles'}>
                        <Button

                        >
                            BACK TO BATTLES
                        </Button>
                    </Link>
                    <div className="cost">
                        <span>
                            <img src={'/assets/img/app/chips.svg'}/>
                            <span className="gradient-primary">{battle.joinCost}</span>
                        </span>
                        <span>join cost</span>
                    </div>
                </div>
                <div>
                    <Cases battle={{currentCase: battle.currentCase, cases: battle.cases}} />
                </div>
                <div className="extras">
                    <span>BATTLE - {battle.id}</span>
                    <Button><img src="/assets/img/app/share.svg"/>Share</Button>
                    <Button><img src="/assets/img/app/info.svg"/>Info</Button>
                </div>
            </div>
            <div className="info"></div>
            <Game
                id={battle.id}
                users={battle.users}
                crate={battle.cases[0] as IBattleCase}
                state={state}
                mode={battle.versus as IBattleVersus}
                slots={slots}
            />
            <div className={`drops-container drops-${battle.versus}`}>
                {
                    Array.from({length: slots}).map((_, index) => {
                        const user = battle.users[index];

                        return (
                            <React.Fragment key={`drop-section-${index}`}>
                                <Drops user={user} total_rounds={battle.total_rounds} />
                            </React.Fragment>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default Battle;
