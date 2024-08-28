"use client"

// import {useEffect} from "react";
import CreateBattle from "@/app/battles/Create/page";
import Battle from "@/app/battles/Battle/page";

const BattleWrapper = ({ params }: { params: { BattleWrapper: string } }) => {
    // get url params
    // useEffect(() => {
    //
    // }, [params.BattleWrapper]);
    return (
        params.BattleWrapper === 'create' ? (
            <CreateBattle />
        ) : (
            <Battle />
        )
    );
}

export default BattleWrapper;
