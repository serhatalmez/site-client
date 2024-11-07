import "./ItemCard.scss";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import ChipsIcon from "@/assets/icons/coin.svg";
import type { ICaseSkin } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";
import { Icons } from "@/constants/icons";

interface ItemCardProps {
  item?: ICaseSkin;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <motion.div
      className={
        item
          ? "card-content"
          : "flex h-[105px] w-full items-center justify-center rounded-md bg-gradient-to-t from-dark-secondary to-gray-main"
      }
      initial={{ scale: 0.9, y: 10 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      key={item ? item.id : "empty"}
    >
      {item ? (
        <>
          <div className="item-info">
            <span className="name">{item.name}</span>
            <span className="price">
              <ChipsIcon />
              {item.price.toFixed(2)}
            </span>
          </div>
          <div className="item">
            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="item-img"
              width={item.name === "GOLD" ? 200 : 72}
              height={item.name === "GOLD" ? 200 : 64}
            />
            <Image
              src="/assets/img/games/battles/item-card-icon.svg"
              alt="item card icon"
              className="item-card-icon"
              width={72}
              height={72}
            />
          </div>
          <div className="item-odds">
            <span>{commafy(item.odds * 100)}% DROP CHANCE</span>
          </div>
        </>
      ) : (
        <Icons.LogoGradient className="size-12 text-gold-main opacity-25" />
      )}
    </motion.div>
  );
};

export default ItemCard;
