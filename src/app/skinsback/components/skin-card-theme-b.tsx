"use client";

import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { SkinsbackSkin } from "@/features/skinsback/types";
import Coin from "@/icons/coin.svg";
import { rarityToColor } from "@/utils/rarity-to-color";
const SkinCardThemeB = ({
  skin,
  addToCart,
  removeFromCart,
  inCart,
}: {
  skin: SkinsbackSkin;
  addToCart: (skin: SkinsbackSkin) => void;
  removeFromCart: (skin: SkinsbackSkin) => void;
  inCart: boolean;
}) => {
  const { game } = useSkinsbackContext();
  const weaponName = skin.name.replace(/\s*\(.*?\)\s*/g, "");
  const wearMatch = skin.name.match(/\(([^)]+)\)/);

  const wearFull = wearMatch ? wearMatch[1] : "";
  const wear = wearFull;

  const imageUrl = `https://steamcommunity-a.akamaihd.net/economy/image/class/${
    game === "cs2" ? 730 : game === "dota2" ? 570 : 252490
  }/${skin.classid}/200x200`;

  const rarityColor = rarityToColor(
    skin.extra.rarity ?? "",
    skin.extra.quality ?? "",
    skin.price,
  );

  return (
    <div
      className="duration-[400ms] group relative flex flex-col justify-center min-h-[240px] cursor-pointer gap-4 overflow-hidden rounded p-4 drop-shadow-sm transition-all hover:translate-y-[-10px] hover:border-primary hover:shadow-lg"
      onClick={() => addToCart(skin)}
      style={
        {
          background: `linear-gradient(180deg, #20252B 0%, #293038 50.96%, #20252B 100%)`,
          "--rarity-color": rarityColor,
          borderBottom: `2px solid ${rarityColor}`,
        } as React.CSSProperties
      }
    >
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center">
            <div className="relative">
              <Image
                height={
                  (skin.extra.type ?? "").toLowerCase() === "gloves" ? 155 : 175
                }
                width={
                  (skin.extra.type ?? "").toLowerCase() === "gloves" ? 155 : 175
                }
                src={imageUrl}
                alt={skin.name}
                style={{
                  filter: "drop-shadow(10px 10px 5px #080808)",
                }}
                className="relative z-10 object-scale-down transition-transform group-hover:rotate-6 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="absolute size-14 blur-2xl"
                  style={{ backgroundColor: rarityColor }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 items-center">
        <span className="text-xs font-bold text-light-1">
          {weaponName.includes(" | ")
            ? weaponName.split(" | ")[1]
            : weaponName.startsWith("Sticker")
              ? weaponName.replace("Sticker | ", "")
              : weaponName}
        </span>
        <div className="flex items-center gap-2 justify-center">
          <Coin className="size-[16px]" />
          <span className="text-xs font-bold text-light-1">
            {Number(skin.price).toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export { SkinCardThemeB };

