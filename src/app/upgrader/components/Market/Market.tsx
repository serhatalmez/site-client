"use client";

import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import { getPaginatedSkins } from "@/features/skin/domains";
import { ISkin } from "@/features/skin/types";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getFullNameFormattedWithLowerCaseAndDash } from "@/utils/getFullNameFormattedWithLowerCaseAndDash";
import "@/app/upgrader/components/Market/Market.scss";

const InventoryPage = () => {
  const { round, setRound } = useUpgraderContext();

  const [items, setItems] = useState<ISkin[]>([]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<"asc" | "desc">("desc");
  const [lessThan, setLessThan] = useState<number | null>(null);
  const [moreThan, setMoreThan] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const query = {
          page: page.toString(),
          sort,
          search,
          lessThan: lessThan ? lessThan.toString() : "",
          moreThan: moreThan ? moreThan.toString() : "",
        };

        const response = await getPaginatedSkins(query);

        if (response.success) {
          setItems(response.data);
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [page, sort, lessThan, moreThan, search]);

  const handleSelectSkin = (skin: ISkin) => {
    setRound((prev) => ({
      ...prev,
      skins: [...prev.skins, skin],
    }));
  };

  const handleDeselectSkin = (skinId: number) => {
    setRound((prev) => ({
      ...prev,
      skins: prev.skins.filter((currentSkin) => currentSkin.id !== skinId),
    }));
  };

  return (
    <div className="scoped-class-games-upgrader-market">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min Price"
          value={moreThan ?? 0}
          onChange={(e) =>
            setMoreThan(e.target.value ? parseInt(e.target.value) : null)
          }
        />
        <input
          type="number"
          placeholder="Max Price"
          value={lessThan ?? 10000}
          onChange={(e) =>
            setLessThan(e.target.value ? parseInt(e.target.value) : null)
          }
        />
        <button
          onClick={() => setSort((prev) => (prev === "asc" ? "desc" : "asc"))}
        >
          {sort === "asc" ? "ASCENDING" : "DESCENDING"}
        </button>
      </div>

      <div className="items-container">
        {loading ? (
          <p>Loading...</p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`inventory-item ${
                round.skins.some((selectedItem) => selectedItem.id === item.id)
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                round.skins.some((selectedItem) => selectedItem.id === item.id)
                  ? handleDeselectSkin(item.id)
                  : handleSelectSkin(item)
              }
            >
              <Image
                height={250}
                width={250}
                src={`https://test.jf.je/img/${getFullNameFormattedWithLowerCaseAndDash(
                  item.name
                )}.png`}
                alt={item.name}
              />
              <p>{item.name}</p>
              <p>${item.price.toFixed(2)}</p>
            </div>
          ))
        )}
      </div>

      <div className="pagination-controls">
        <button onClick={() => setPage((prev) => Math.max(prev - 1, 1))}>
          Previous
        </button>
        <button onClick={() => setPage((prev) => prev + 1)}>Next</button>
      </div>

      {/* <div className="selected-items">
        <h3>Selected Items</h3>
        <button onClick={() => setRound((prev) => ({ ...prev, skins: [] }))}>
          Deselect All
        </button>
        {round.skins.map((skin) => (
          <div key={skin.id} className="selected-item">
            <Image height={30} width={30} src={skin.name} alt={skin.name} />
            <p>{skin.name}</p>
            <p>${skin.price.toFixed(2)}</p>
            <button onClick={() => handleDeselectSkin(skin.id)}>Remove</button>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export { InventoryPage };
