"use client";

import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { SkinsbackSkin } from "@/features/skinsback/types";
import Coin from "@/icons/coin.svg";
import { rarityToColor } from "@/utils/rarity-to-color";

const WEAR_SHORT: Record<string, string> = {
  "Factory New": "FN",
  "Minimal Wear": "MW",
  "Field-Tested": "FT",
  "Well-Worn": "WW",
  "Battle-Scarred": "BS",
};

const WEAR_QUALITY: Record<string, number> = {
  "Factory New": 100,
  "Minimal Wear": 80,
  "Field-Tested": 55,
  "Well-Worn": 30,
  "Battle-Scarred": 10,
};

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
  const isStatTrak = /StatTrak™/i.test(skin.name);
  const isSouvenir = /Souvenir/i.test(skin.name);
  const weaponName = skin.name.replace(/\s*\(.*?\)\s*/g, "");
  const wearMatch = skin.name.match(/\(([^)]+)\)/);
  const wearFull = wearMatch ? wearMatch[1] : "";
  const wear = wearFull;
  const wearShort = WEAR_SHORT[wear] ?? wear;
  const wearQuality = WEAR_QUALITY[wear] ?? null;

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
      <div
        className="flex h-[75px] items-center overflow-hidden rounded-xl border bg-dark-2 p-3"
        style={
          {
            borderColor: `${rarityColor}44`,
            "--rarity-color": rarityColor,
          } as React.CSSProperties
        }
      >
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
              className="relative z-10 object-scale-down drop-shadow-[10px_10px_5px_#080808]"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                height={35}
                width={35}
                src="/icons/csdiamonds.svg"
                alt=""
                className="opacity-[0.08]"
              />
              <span
                className="absolute size-8 opacity-50 blur-lg"
                style={{ backgroundColor: rarityColor }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center gap-2 font-bold text-light-1">
          <Coin className="size-[16px]" />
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
      className="duration-[400ms] group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-[linear-gradient(145deg,#14161e_0%,#1c1f2b_100%)] drop-shadow-sm transition-all hover:translate-y-[-4px] hover:[box-shadow:0_0_30px_color-mix(in_srgb,var(--rarity-color)_15%,transparent)]"
      onClick={() => addToCart(skin)}
      style={
        {
          borderColor: `${rarityColor}55`,
          "--rarity-color": rarityColor,
        } as React.CSSProperties
      }
    >
      {(isStatTrak || isSouvenir) && (
        <div className="absolute left-2.5 top-2.5 z-10 flex gap-1.5">
          {isStatTrak && (
            <span
              className="rounded bg-[linear-gradient(135deg,#cf6a32,#e68a3e)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_2px_8px_rgba(207,106,50,0.4)]"
            >
              StatTrak™
            </span>
          )}
          {isSouvenir && (
            <span
              className="rounded bg-[linear-gradient(135deg,#ffd700,#ffb800)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a] shadow-[0_2px_8px_rgba(255,215,0,0.3)]"
            >
              Souvenir
            </span>
          )}
        </div>
      )}

      <div className="relative flex h-[160px] items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.5)_100%)]" />

        <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center">
          <span
            className="absolute h-[90px] w-[90px] rounded-full opacity-20 blur-2xl"
            style={{ backgroundColor: rarityColor }}
          />
          <Image
            src="/icons/csdiamonds.svg"
            width={110}
            height={110}
            alt=""
            className="opacity-[0.08]"
          />
        </div>

        <Image
          height={
            (skin.extra.type ?? "").toLowerCase() === "gloves" ? 130 : 150
          }
          width={
            (skin.extra.type ?? "").toLowerCase() === "gloves" ? 130 : 150
          }
          src={imageUrl}
          alt={skin.name}
          className="relative z-[3] object-scale-down drop-shadow-[8px_8px_4px_#080808]"
        />

        {skin.stickers && skin.stickers.length > 0 && (
          <div className="absolute right-2 top-2 z-[3] flex flex-col gap-1">
            {skin.stickers.map((sticker, index) => (
              <Image
                key={index}
                height={24}
                width={24}
                src={sticker.img}
                alt={sticker.name}
                className="object-cover"
              />
            ))}
          </div>
        )}
      </div>

      <div className="relative flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-light-3">
          {weaponName.includes(" | ")
            ? weaponName.split(" | ")[0].replace("★ ", "")
            : weaponName.startsWith("Sticker")
              ? "Sticker"
              : weaponName.replace("★ ", "")}
        </h3>

        <h3 className="text-sm font-bold leading-tight text-light-1">
          {weaponName.includes(" | ")
            ? weaponName.split(" | ")[1]
            : weaponName.startsWith("Sticker")
              ? weaponName.replace("Sticker | ", "")
              : weaponName}
        </h3>

        {wear && (
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
              {wearQuality !== null && (
                <div
                  className="h-full rounded-full bg-white/40 transition-all"
                  style={{ width: `${wearQuality}%` }}
                />
              )}
            </div>
            <span className="flex-shrink-0 whitespace-nowrap text-[10px] text-light-3">
              {wearShort}
              {skin.float
                ? ` · ${parseFloat(skin.float).toFixed(3)}`
                : ""}
            </span>
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-3">
          <Coin className="size-[16px]" />
          <span className="text-lg font-bold text-light-1">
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

export { SkinCard };
