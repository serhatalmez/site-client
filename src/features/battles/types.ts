interface IBattle {
    id: number;
    users: { avatar: string, display_name: string, xp: number }[];
    currentCase: number;
    cases: IBattleCase[];
    joinCost: number;
    type: string;
    date: string;
}

interface IBattleJoin {
    success: boolean;
    data: {
        id: number;
    };
}

interface IBattleCase {
    id: string;
    image: string;
    amount: number;
}

interface IBattleUser {
    avatar: string;
    display_name: string;
    xp: number;
    total_won: number;
}

interface IBattleItems {
    name: string;
    image: string;
    price: number;
}

export { IBattle, IBattleJoin, IBattleCase, IBattleItems, IBattleUser };
