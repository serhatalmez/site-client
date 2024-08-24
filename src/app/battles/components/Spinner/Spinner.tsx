import React from "react";
import {IBattleItems, IBattleUser} from "@/features/battles/types";


type ISpinnerProps = {
    items: IBattleItems[];
    winning_item: IBattleItems;
    user: IBattleUser;
}

const Spinner: React.FC<ISpinnerProps> = ({ items, winning_item, user }) => {
    return (
        <div className="scoped-spinner">
            <div className="spinner">
                <div className="spinner-inner">
                    <img src="/assets/img/games/battles/spinner.svg" />
                </div>
                <div className="spinner-shadow"></div>
            </div>
            <div className="spinner-text">{}</div>
        </div>
    );
}

export default Spinner;
