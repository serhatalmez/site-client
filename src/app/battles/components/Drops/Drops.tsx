import { IBattleUser} from "@/features/battles/types";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import React from "react";

import './Drops.scss';
import Avatar from "@/app/battles/components/Avatar/Avatar";

const Drops = ({ user, total_rounds }: { user: IBattleUser, total_rounds: number }) => {
    return (
        <div className="drops-content">
            <div className="drops-header">
                { user && (
                    <Avatar avatar={user.avatar} display_name={user.display_name} won={user.total_won?.toString()} type="drops-header"/>
                )}
            </div>
            <div className='drops'>
                {
                    Array.from({ length: total_rounds }, (_, index) => {

                        const drop = user ? user.drops![index] : undefined;

                        return (
                            <React.Fragment key={`item-card-${index}`}>
                                <ItemCard item={drop} />
                            </React.Fragment>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Drops;
