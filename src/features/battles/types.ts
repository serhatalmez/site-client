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
    id?: string;
    image: string;
    amount?: number;
    name?: string;
    items?: IBattleItems[];
    active?: boolean;
    price?: number;
}

interface IBattleGame {
    id: string;
    users: IBattleUser[];
    crate?: IBattleCase;
    state: string;
    mode: IBattleVersus;
    versus: string;
    slots: number;
}


type IBattleVersus = '1v1' | '1v1v1' | '1v1v1v1' | '2v2';

interface IBattleUser {
    avatar?: string;
    display_name?: string;
    xp?: number;
    total_won?: string;
    winning_item?: IBattleItems;
    drops?: IBattleItems[];
}

interface IBattleItems {
    name?: string;
    image?: string;
    price?: number;
}

export { IBattle, IBattleJoin, IBattleCase, IBattleItems, IBattleUser, IBattleGame, IBattleVersus};
