"use client";

import { SkinsbackSkin } from "@/features/skinsback/types";
import Image from "next/image";
import React from "react";
import { FaEye } from "react-icons/fa";

import "@/app/skinsback/components/Market/SkinCard/SkinCard.scss";
import { rarityToColor } from "@/utils/rarityToColor";
import { Button } from "@/components/Button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";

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

  if (inCart) {
    return (
      <div className="skin-card-horizontal">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100px",
          }}
        >
          <Image
            height={
              (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 100
            }
            width={
              (skin.extra.type ?? "").toLowerCase() === "gloves" ? 87.5 : 100
            }
            src={`https://steamcommunity-a.akamaihd.net/economy/image/class/${
              game === "cs2" ? 730 : game === "dota2" ? 570 : 252490
            }/${skin.classid}/200x200`}
            alt={skin.name}
            className="skin-image-horizontal"
            style={{
              objectFit: "scale-down",
              zIndex: 2,
            }}
          />
          <Image
            height={75}
            width={75}
            src="/assets/img/app/logo.svg"
            alt="logo"
            id="skin-logo"
            className="skin-image-horizontal"
            style={{
              filter: `drop-shadow(0px 1000px 0 ${rarityToColor(
                skin.extra.rarity ?? "",
                skin.extra.quality ?? "",
                skin.price
              )})`,
            }}
          />

          <span
            style={{
              backgroundColor: rarityToColor(
                skin.extra.rarity ?? "",
                skin.extra.quality ?? "",
                skin.price
              ),
              zIndex: 0,
            }}
            className="skin-image-horizontal glowing"
          ></span>
        </div>

        <div className="price-section-horizontal">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={16}
            height={16}
            style={{ marginRight: 5 }}
          />
          {skin.price.toFixed(2)}
        </div>

        <Button onClick={() => removeFromCart(skin)}>X</Button>
      </div>
    );
  }

  return (
    <div className="skin-card" onClick={() => addToCart(skin)}>
      <div className="skin-card-header">
        <h3>
          {weaponName.startsWith("Sticker")
            ? weaponName.replace("Sticker | ", "")
            : weaponName}
        </h3>
      </div>
      {wear !== "" && <span className="wear-text">({wear})</span>}

      <div className="image-container">
        <Image
          height={
            (skin.extra.type ?? "").toLowerCase() === "gloves" ? 175 : 200
          }
          width={(skin.extra.type ?? "").toLowerCase() === "gloves" ? 175 : 200}
          src={`https://steamcommunity-a.akamaihd.net/economy/image/class/${
            game === "cs2" ? 730 : game === "dota2" ? 570 : 252490
          }/${skin.classid}/200x200`}
          alt={skin.name}
          className="skin-image"
          style={{
            objectFit: "scale-down",
            zIndex: 2,
          }}
        />
        <Image
          height={175}
          width={175}
          src="/assets/img/app/logo.svg"
          alt="logo"
          className="skin-image"
          id="skin-logo"
          style={{
            filter: `drop-shadow(0px 1000px 0 ${rarityToColor(
              skin.extra.rarity ?? "",
              skin.extra.quality ?? "",
              skin.price
            )})`,
          }}
        />

        <span
          style={{
            backgroundColor: rarityToColor(
              skin.extra.rarity ?? "",
              skin.extra.quality ?? "",
              skin.price
            ),
            zIndex: 0,
          }}
          className="skin-image glowing"
        ></span>
      </div>

      <FaEye
        id={`inspect-icon`}
        onClick={(e) => {
          e.stopPropagation();
          window.open(skin.link, "_blank");
        }}
      />

      <div className="skin-details">
        {skin.float && (
          <div className="float-section">
            {parseFloat(skin.float).toFixed(3)}
          </div>
        )}
        <div className="price-section">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={12}
            height={12}
            style={{ marginRight: 5 }}
          />
          {skin.price.toFixed(2)}
        </div>
      </div>

      {skin.stickers && skin.stickers.length > 0 && (
        <div className="stickers-section">
          {skin.stickers.map((sticker, index) => (
            <div className="sticker" key={index}>
              <Image
                height={30}
                width={30}
                src={sticker.img}
                alt={sticker.name}
                className="sticker-image"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { SkinCard };
