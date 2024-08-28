import { IBattleItems } from "@/features/battles/types";

import './ItemCard.scss';

interface ItemCardProps {
    item?: IBattleItems;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
    return (
        <div className={item ? 'card-content' : 'empty-card'}>
            {
                item ? (
                    <>
                        <div className="item-info">
                            <span className="name">{item.name}</span>
                            <span className="price"><img src="/assets/img/app/chips.svg" />{item.price}</span>
                        </div>
                        <div className="item">
                            <img src={item.image} alt={item.name} className="item-img" />
                            <img src="/assets/img/games/battles/item-card-icon.svg" alt="item card icon" className="item-card-icon" />
                        </div>
                    </>
                ) : (
                    <img src="/assets/img/games/battles/item-card-empty.svg" alt="item card icon" className="item-card-icon" />
                )
            }
        </div>
    );
}

export default ItemCard;
