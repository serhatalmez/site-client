import { ICaseSkin } from "@/features/battles/types";

import "./ItemCard.scss";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";

interface ItemCardProps {
  item?: ICaseSkin;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <div className={item ? "card-content" : "empty-card"}>
      {item ? (
        <>
          <div className="item-info">
            <span className="name">{item.name}</span>
            <span className="price">
              <ChipsIcon />
              {item.price}
            </span>
          </div>
          <div className="item">
            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="item-img"
              width={72}
              height={72}
            />
            <Image
              src="/assets/img/games/battles/item-card-icon.svg"
              alt="item card icon"
              className="item-card-icon"
              width={72}
              height={72}
            />
          </div>
        </>
      ) : (
        <Image
          src="/assets/img/games/battles/item-card-empty.svg"
          alt="item card icon"
          className="item-card-icon"
          width={44}
          height={44}
        />
      )}
    </div>
  );
};

export default ItemCard;
