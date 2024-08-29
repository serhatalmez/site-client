"use client";

import React, {useMemo, useState} from 'react';
import { Button } from '@/components/Button/Button';
import BattleTile from '@/app/battles/components/Tile/BattleTile';
import './page.scss';
import DropDown from "@/components/DropDown/DropDown";
import { motion } from "framer-motion";
import Link from "next/link";

interface Battle {
    date: string; // or Date if you use Date objects directly
    joinCost: number;
}

// Define the sort options
type SortOption = 'Latest' | 'Oldest' | 'Price Desc' | 'Price Asc';

const Battles: React.FC = () => {
    const [sortOption, setSortOption] = useState<string>("Latest");
    const sortBy = ["Latest", "Price Desc", "Price Asc", "Oldest"];

    // Battle list sorting
    const sortFunctions: Record<SortOption, (a: Battle, b: Battle) => number> = {
        "Latest": (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        "Oldest": (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        "Price Desc": (a, b) => b.joinCost - a.joinCost,
        "Price Asc": (a, b) => a.joinCost - b.joinCost,
    };
    
    // Ensure that sortOption is a valid key in sortFunctions
    const sortedBattles = useMemo(() => {
        // Type assertion ensures `sortOption` is one of the valid keys
        const sortFunction = sortFunctions[sortOption as SortOption] || (() => 0);
    
        return [...activeBattles].sort(sortFunction);
    }, [sortOption, activeBattles]);
    return (
        <div className="scoped-class-pages-games-battles">
            {/* Battles top panel */}
            <div className="top-panel">
                <div className="active-battles">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                              d="M0.838384 3.94895C0.709851 3.81617 0.638409 3.63556 0.64014 3.44779L0.664398 0.816683C0.668413 0.381227 1.00914 0.0292338 1.43066 0.025087L3.97755 3.17516e-05C4.15932 -0.00175639 4.33414 0.0720474 4.46268 0.204831L8.00568 3.86499L4.3814 7.60911L0.838384 3.94895ZM16.0113 0.0116155C15.8295 0.00982716 15.6546 0.083631 15.5262 0.216415L5.84575 10.2168L9.47008 13.961L19.1504 3.96054C19.279 3.82776 19.3504 3.64715 19.3486 3.45937L19.3244 0.828269C19.3204 0.392813 18.9797 0.0408209 18.5582 0.0366737L16.0113 0.0116155ZM3.52071 10.6407C3.29411 10.4067 2.92672 10.4067 2.70012 10.6407L1.60599 11.7711C1.37939 12.0051 1.37939 12.3847 1.60599 12.6187L3.04203 14.1023C3.26863 14.3364 3.26863 14.7159 3.04203 14.95L0.169951 17.917C-0.0566503 18.1512 -0.0566503 18.5307 0.16995 18.7648L1.1957 19.8244C1.4223 20.0585 1.78969 20.0585 2.01629 19.8244L4.88838 16.8574C5.11498 16.6233 5.48237 16.6233 5.70897 16.8574L7.14501 18.3409C7.37161 18.575 7.739 18.575 7.9656 18.3409L9.05976 17.2106C9.28632 16.9765 9.28632 16.5969 9.05976 16.3629L3.52071 10.6407ZM10.9402 16.3629C10.7137 16.5969 10.7137 16.9765 10.9402 17.2106L12.0344 18.3409C12.261 18.575 12.6284 18.575 12.855 18.3409L14.291 16.8574C14.5176 16.6233 14.885 16.6233 15.1116 16.8574L17.9837 19.8244C18.2103 20.0585 18.5777 20.0585 18.8043 19.8244L19.8301 18.7648C20.0566 18.5307 20.0566 18.1512 19.8301 17.917L16.958 14.95C16.7314 14.7159 16.7314 14.3364 16.958 14.1023L18.394 12.6187C18.6206 12.3847 18.6206 12.0051 18.394 11.7711L17.2999 10.6407C17.0733 10.4067 16.7059 10.4067 16.4793 10.6407L10.9402 16.3629Z"
                              fill="url(#paint0_linear_790_99839)"/>
                        <defs>
                            <linearGradient id="paint0_linear_790_99839" x1="20" y1="-1.05363e-05" x2="-0.681283"
                                            y2="0.731214" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#FFCB45"/>
                                <stop offset="1" stop-color="#FFDF8D"/>
                            </linearGradient>
                        </defs>
                    </svg>

                    <span className="gradient-primary">
                        {/* Amount of active battles */}
                        {activeBattles.length} {activeBattles.length === 1 ? "BATTLE" : "BATTLES"}
                    </span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                              d="M0.838384 3.94895C0.709851 3.81617 0.638409 3.63556 0.64014 3.44779L0.664398 0.816683C0.668413 0.381227 1.00914 0.0292338 1.43066 0.025087L3.97755 3.17516e-05C4.15932 -0.00175639 4.33414 0.0720474 4.46268 0.204831L8.00568 3.86499L4.3814 7.60911L0.838384 3.94895ZM16.0113 0.0116155C15.8295 0.00982716 15.6546 0.083631 15.5262 0.216415L5.84575 10.2168L9.47008 13.961L19.1504 3.96054C19.279 3.82776 19.3504 3.64715 19.3486 3.45937L19.3244 0.828269C19.3204 0.392813 18.9797 0.0408209 18.5582 0.0366737L16.0113 0.0116155ZM3.52071 10.6407C3.29411 10.4067 2.92672 10.4067 2.70012 10.6407L1.60599 11.7711C1.37939 12.0051 1.37939 12.3847 1.60599 12.6187L3.04203 14.1023C3.26863 14.3364 3.26863 14.7159 3.04203 14.95L0.169951 17.917C-0.0566503 18.1512 -0.0566503 18.5307 0.16995 18.7648L1.1957 19.8244C1.4223 20.0585 1.78969 20.0585 2.01629 19.8244L4.88838 16.8574C5.11498 16.6233 5.48237 16.6233 5.70897 16.8574L7.14501 18.3409C7.37161 18.575 7.739 18.575 7.9656 18.3409L9.05976 17.2106C9.28632 16.9765 9.28632 16.5969 9.05976 16.3629L3.52071 10.6407ZM10.9402 16.3629C10.7137 16.5969 10.7137 16.9765 10.9402 17.2106L12.0344 18.3409C12.261 18.575 12.6284 18.575 12.855 18.3409L14.291 16.8574C14.5176 16.6233 14.885 16.6233 15.1116 16.8574L17.9837 19.8244C18.2103 20.0585 18.5777 20.0585 18.8043 19.8244L19.8301 18.7648C20.0566 18.5307 20.0566 18.1512 19.8301 17.917L16.958 14.95C16.7314 14.7159 16.7314 14.3364 16.958 14.1023L18.394 12.6187C18.6206 12.3847 18.6206 12.0051 18.394 11.7711L17.2999 10.6407C17.0733 10.4067 16.7059 10.4067 16.4793 10.6407L10.9402 16.3629Z"
                              fill="url(#paint0_linear_790_99839)"/>
                        <defs>
                            <linearGradient id="paint0_linear_790_99839" x1="20" y1="-1.05363e-05" x2="-0.681283"
                                            y2="0.731214" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#FFCB45"/>
                                <stop offset="1" stop-color="#FFDF8D"/>
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                {/* Buttons on right side */}
                <div className="right">

                    <DropDown
                        options={sortBy}
                        placeholder="Sort By"
                        children={sortOption}
                        onOptionSelected={(option) => setSortOption(option)}  // New prop to handle selection
                    />
                    <Link href="/battles/create">
                        <Button>CREATE BATTLE</Button>
                    </Link>
                </div>
            </div>
            <div className="seperator"></div>
            {/* Battles List */}
            <div className="battles-list">
                {sortedBattles.map((battle, index) => (
                    <motion.div
                        key={`battle-${battle.id}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <BattleTile battle={battle}/>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

// DUMMY DATA
const activeBattles: ({
    date: string;
    cases: ({ image: string; amount: number; id: string } | { image: string; amount: number; id: string } | {
        image: string;
        amount: number;
        id: string
    })[];
    currentCase: number;
    id: number;
    type: string;
    joinCost: number;
    users: ({ xp: number; avatar: string; display_name: string } | {
        xp: number;
        avatar: string;
        display_name: string
    } | { xp: number; avatar: string; display_name: string })[]
} | {
    date: string;
    cases: any[];
    currentCase: number;
    id: number;
    joinCost: number;
    type: string;
    users: ({ xp: number; avatar: string; display_name: string } | {
        xp: number;
        avatar: string;
        display_name: string
    })[]
} | {
    date: string;
    cases: any[];
    currentCase: number;
    id: number;
    type: string;
    joinCost: number;
    users: ({ xp: number; avatar: string; display_name: string } | {
        xp: number;
        avatar: string;
        display_name: string
    } | { xp: number; avatar: string; display_name: string } | {
        xp: number;
        avatar: string;
        display_name: string
    })[]
})[] = [
    {
        id: 1, // Assuming id should be a number, so converting "1" to 1
        type: "normal",
        joinCost: 1000,
        cases: [
            {
                id: "test-case-1", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968105668247634/spearmint.png?ex=66ca166e&is=66c8c4ee&hm=6e9089955dfc647233bcda48349e3dde47528b07e733ceaa1b7196f4069e103d&",
                amount: 2,
            },
            {
                id: "test-case-2", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968106360176670/sphinx.png?ex=66ca166f&is=66c8c4ef&hm=cf34e2801ca3fc7d4fb00601983229cc77389ceb1aef1a8c00190efca4cebf4a&",
                amount: 2,
            },
            {
                id: "test-case-1", // Assuming a unique ID string for each case
                image: "https://cdn.discordapp.com/attachments/1269619353750339615/1272968106964291624/stealth.png?ex=66ca166f&is=66c8c4ef&hm=364e249dd892b75180c33ba9921d4db479bb5a341f86c3c9589cbc7426826180&",
                amount: 2,
            },
        ],
        users: [
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "", // Assuming display_name and xp should be provided
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
        ],
        date: '2022-01-01T00:00:00.000Z',
        currentCase: 0,
    },
    {
        id: 2, // Assuming id should be a number
        joinCost: 124,
        type: "normal",
        cases: [],
        users: [
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
        ],
        currentCase: 0,
        date: '2024-04-01T00:00:00.000Z',
    },
    {
        id: 3, // Assuming id should be a number
        type: "cursed",
        cases: [],
        joinCost: 24214,
        users: [
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
            {
                avatar: "https://via.placeholder.com/150",
                display_name: "",
                xp: 0,
            },
        ],
        currentCase: 0,
        date: '2022-01-01T00:00'
    },
];


export default Battles;
