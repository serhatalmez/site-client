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

  if (inCart) {
    return (
      <div className="flex h-[75px] items-center overflow-hidden rounded border border-[#202430] bg-dark-2 p-3 ">
        <div className="relative flex h-full w-[100px] shrink-0 items-center justify-center">
          <div className="relative">
            <Image
              height={
                (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 80
              }
              width={
                (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 80
              }
              src={imageUrl}
              alt={skin.name}
              style={{
                filter: "drop-shadow(10px 10px 5px #080808)",
              }}
              className="relative z-10 object-scale-down"
            />

            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ "--rarity-color": rarityColor } as React.CSSProperties}
            >
              <Image
                height={35}
                width={35}
                src="/web-app-manifest-192x192.png"
                alt="logo"
                className="opacity-[0.075]"
                style={{
                  filter: `drop-shadow(0px 1000px 0 var(--rarity-color))`,
                }}
              />
              <span
                className="absolute size-8 opacity-50 blur-lg"
                style={{ backgroundColor: rarityColor }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center gap-2 font-bold text-light-1">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={16}
            height={16}
          />
          <span>
            {Number(skin.price).toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => removeFromCart(skin)}
          className="shrink-0"
        >
          X
        </Button>
      </div>
    );
  }

  return (
    <div
      className="duration-[400ms] group relative grid  cursor-pointer grid-rows-[1fr_auto_auto_auto] gap-4 overflow-hidden rounded border border-[#202430] bg-dark-4 p-4 drop-shadow-sm transition-all hover:translate-y-[-10px] hover:border-primary hover:shadow-lg"
      onClick={() => addToCart(skin)}
      style={
        {
          background: `radial-gradient(73% 54.75% at 4.67% 0%, #2B2F3E 0%, #191B22 100%)`,
          "--rarity-color": rarityColor,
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
                <Image
                  height={75}
                  width={75}
                  src="/web-app-manifest-192x192.png"
                  alt="logo"
                  className="opacity-[0.075]"
                  style={{
                    filter: `drop-shadow(0 1000px 0 var(--rarity-color))`,
                  }}
                />
                <span
                  className="absolute size-12 opacity-35 blur-lg"
                  style={{ backgroundColor: rarityColor }}
                />
              </div>
            </div>
          </div>

          {skin.stickers && skin.stickers.length > 0 && (
            <div className="flex flex-col gap-2">
              {skin.stickers.map((sticker, index) => (
                <Image
                  key={index}
                  height={30}
                  width={30}
                  src={sticker.img}
                  alt={sticker.name}
                  className="object-cover"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-xs text-light-3">
          {weaponName.includes(" | ")
            ? weaponName.split(" | ")[0].replace("★ ", "")
            : weaponName.startsWith("Sticker")
              ? "Sticker"
              : weaponName.replace("★ ", "")}
        </h3>
        <h3 className="text-sm font-bold text-light-1">
          {weaponName.includes(" | ")
            ? weaponName.split(" | ")[1]
            : weaponName.startsWith("Sticker")
              ? weaponName.replace("Sticker | ", "")
              : weaponName}
        </h3>
      </div>

      <div className="flex items-center gap-2">
        <Image
          src="/assets/img/app/chips.svg"
          alt="Chips"
          width={16}
          height={16}
        />
        <span className="text-lg font-bold text-light-1">
          {Number(skin.price).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
      </div>

      {skin.float && (
        <div className="flex items-center justify-between text-sm text-light-2">
          <span>{wear}</span>
          <div className="flex items-center gap-2">
            <span>{parseFloat(skin.float).toFixed(3)}</span>
            <FaEye
              className="cursor-pointer text-light-2 transition-colors hover:text-yellow-2"
              onClick={(e) => {
                e.stopPropagation();
                window.open(skin.link, "_blank");
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export { SkinCard };
