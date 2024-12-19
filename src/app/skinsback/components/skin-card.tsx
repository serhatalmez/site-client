"use client";

import Image from "next/image";
import React from "react";
import { FaEye } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { SkinsbackSkin } from "@/features/skinsback/types";
import { rarityToColor } from "@/utils/rarity-to-color";

const SkinCard = ({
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
  const wear = wearMatch ? wearMatch[1] : "";

  const imageUrl = `https://steamcommunity-a.akamaihd.net/economy/image/class/${
    game === "cs2" ? 730 : game === "dota2" ? 570 : 252490
  }/${skin.classid}/200x200`;

  if (inCart) {
    return (
      <div className="relative mb-2 flex h-[75px] items-center justify-between overflow-hidden rounded-lg border-solid border-white/50 bg-dark-secondary p-3">
        <div className="flex w-[100px] items-center justify-center">
          <Image
            height={
              (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 100
            }
            width={
              (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 100
            }
            src={imageUrl}
            alt={skin.name}
            style={{
              filter: "drop-shadow(10px 10px 5px #080808)",
            }}
            className="absolute z-10 object-scale-down"
          />
          <Image
            height={75}
            width={75}
            src="/assets/img/app/logo.svg"
            alt="logo"
            className="absolute"
            style={{
              opacity: "0.075",
              filter: `drop-shadow(0px 1000px 0 ${rarityToColor(
                skin.extra.rarity ?? "",
                skin.extra.quality ?? "",
                skin.price,
              )})`,
            }}
          />
          <span
            className="absolute size-12 opacity-50 blur-lg"
            style={{
              backgroundColor: rarityToColor(
                skin.extra.rarity ?? "",
                skin.extra.quality ?? "",
                skin.price,
              ),
            }}
          ></span>
        </div>
        <div className="mr-3 flex items-center font-bold text-gold-main">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={16}
            height={16}
            className="mr-2"
          />
          {skin.price.toFixed(2)}
        </div>
        <Button variant="secondary" onClick={() => removeFromCart(skin)}>
          X
        </Button>
      </div>
    );
  }

  return (
    <div
      className="duration-[400s] group relative flex h-[300px] cursor-pointer flex-col items-center overflow-hidden rounded-[10px] border-2 border-solid border-white/50 p-5 transition-all hover:translate-y-[-10px] hover:border-primary hover:shadow-lg"
      onClick={() => addToCart(skin)}
    >
      <div className="relative mb-[5px] w-full text-center">
        <h3 className="m-0 text-base text-gold-main">
          {weaponName.startsWith("Sticker")
            ? weaponName.replace("Sticker | ", "")
            : weaponName}
        </h3>
        {wear && (
          <span className="flex justify-center text-sm text-white/50">
            ({wear})
          </span>
        )}
      </div>
      <div className="flex h-[200px] items-center justify-center">
        <Image
          height={
            (skin.extra.type ?? "").toLowerCase() === "gloves" ? 175 : 200
          }
          width={(skin.extra.type ?? "").toLowerCase() === "gloves" ? 175 : 200}
          src={imageUrl}
          alt={skin.name}
          style={{
            filter: "drop-shadow(10px 10px 5px #080808)",
          }}
          className="absolute z-10 object-scale-down transition-transform group-hover:rotate-6 group-hover:scale-110"
        />
        <Image
          height={175}
          width={175}
          src="/assets/img/app/logo.svg"
          alt="logo"
          className="absolute"
          style={{
            opacity: "0.075",
            filter: `drop-shadow(0 1000px 0 ${rarityToColor(
              skin.extra.rarity ?? "",
              skin.extra.quality ?? "",
              skin.price,
            )})`,
          }}
        />
        <span
          className="absolute size-12 opacity-50 blur-lg"
          style={{
            backgroundColor: rarityToColor(
              skin.extra.rarity ?? "",
              skin.extra.quality ?? "",
              skin.price,
            ),
          }}
        ></span>
      </div>

      <div className="flex w-full items-end justify-end">
        <FaEye
          className="z-50 cursor-pointer text-right text-white/50 transition-colors hover:text-gold-main"
          onClick={(e) => {
            e.stopPropagation();
            window.open(skin.link, "_blank");
          }}
        />
      </div>

      <div className="flex w-full items-center justify-between text-sm text-white/50">
        {skin.float && (
          <div className="flex-1 text-left">
            {parseFloat(skin.float).toFixed(3)}
          </div>
        )}

        <div className="flex flex-1 items-center justify-end font-bold text-gold-main">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={12}
            height={12}
            className="mr-1"
          />
          {skin.price.toFixed(2)}
        </div>
      </div>
      {skin.stickers && skin.stickers.length > 0 && (
        <div className="absolute left-2 top-[80px] flex flex-col">
          {skin.stickers.map((sticker, index) => (
            <div className="mt-1" key={index}>
              <Image
                height={30}
                width={30}
                src={sticker.img}
                alt={sticker.name}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { SkinCard };
