import "@/app/skinsback/components/Market/Market.scss";

import { useEffect, useRef, useState } from "react";
import { FaCartArrowDown } from "react-icons/fa";

import { SkinCard } from "@/app/skinsback/components/Market/SkinCard";
import { DropDown } from "@/components/DropDown";
import { useAppContext } from "@/contexts/AppContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { SkinsbackSkin } from "@/features/skinsback/types";

const Market = () => {
  const { skins, addToCart, removeFromCart } = useSkinsbackContext();
  const { isMobile } = useAppContext();
  const [filteredSkins, setFilteredSkins] = useState<SkinsbackSkin[]>([]);
  const [displayedSkins, setDisplayedSkins] = useState<SkinsbackSkin[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [nameFilter, setNameFilter] = useState("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [minPriceText, setMinPriceText] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [maxPriceText, setMaxPriceText] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"Ascending" | "Descending">(
    "Descending",
  );
  const [priceRange, setPriceRange] = useState<string>("All");
  const ITEMS_PER_PAGE = 20;
  const { openedModals, toggleModal } = useModalContext();

  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const applyFilters = () => {
      let filtered = skins;

      if (nameFilter) {
        filtered = filtered.filter((skin) =>
          skin.name.toLowerCase().includes(nameFilter.toLowerCase()),
        );
      }

      if (minPrice !== null && minPrice > 0) {
        filtered = filtered.filter((skin) => skin.price >= minPrice);
      }

      if (maxPrice !== null && maxPrice > 0) {
        filtered = filtered.filter((skin) => skin.price <= maxPrice);
      }

      filtered = filtered.sort((a, b) =>
        sortOrder === "Ascending" ? a.price - b.price : b.price - a.price,
      );

      setFilteredSkins(filtered);
      setDisplayedSkins(filtered.slice(0, ITEMS_PER_PAGE));
    };

    applyFilters();
  }, [skins, nameFilter, minPrice, maxPrice, sortOrder]);

  const handlePriceRange = (range: string) => {
    setPriceRange(range);
    switch (range) {
      case "All":
        setMinPrice(null);
        setMaxPrice(null);
        break;
      case "500.00+":
        setMinPrice(500);
        setMaxPrice(null);
        break;
      case "250.00 - 500.00":
        setMinPrice(250);
        setMaxPrice(500);
        break;
      case "100.00 - 250.00":
        setMinPrice(100);
        setMaxPrice(250);
        break;
      case "25.00 - 100.00":
        setMinPrice(25);
        setMaxPrice(100);
        break;
      case "10.00 - 25.00":
        setMinPrice(10);
        setMaxPrice(25);
        break;
      case "5.00 - 10.00":
        setMinPrice(5);
        setMaxPrice(10);
        break;
      case "0.50 - 5.00":
        setMinPrice(0.5);
        setMaxPrice(5);
        break;
    }
  };

  const loadMore = () => {
    const nextPage = currentPage + 1;
    const newSkins = filteredSkins.slice(0, nextPage * ITEMS_PER_PAGE);
    setDisplayedSkins(newSkins);
    setCurrentPage(nextPage);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          filteredSkins.length > displayedSkins.length
        ) {
          loadMore(); // Load more skins when the bottom of the list is visible
        }
      },
      {
        root: null,
        rootMargin: "200px", // Load more when 200px away from the bottom
        threshold: 0.1, // 10% of the target element is visible
      },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(observerRef.current); // Cleanup observer
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayedSkins, filteredSkins]);

  return (
    <div className="market-container">
      {isMobile && (
        <div className="market-mobile-only">
          <div
            className="cart-button"
            onClick={() => toggleModal(EModalType.MOBILECART, "open")}
          >
            <FaCartArrowDown size={20} color="#9999BB" />
          </div>
        </div>
      )}
      <div className="filter-section">
        {/* <input
          type="text"
          id="search"
          placeholder="Search for items..."
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        /> */}
        <div className="input-group gradient-border">
          <label className="gradient-border">Item Name</label>
          <input
            type="text"
            placeholder="Search for items..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
        </div>
        {/* <input
          type="text"
          className="text-number-input"
          placeholder=">"
          value={minPriceText}
          onChange={(e) => {
            const amount = e.target.value;

            if (!amount || amount.match(/^[0-9]\d*(\.\d{0,2})?$/)) {
              setMinPriceText(amount);
            }
          }}
          onBlur={() => {
            const parsedAmount = parseFloat(minPriceText);
            setMinPrice(isNaN(parsedAmount) ? 0 : parsedAmount);
          }}
        />
        <input
          type="text"
          className="text-number-input"
          placeholder="<"
          value={maxPriceText}
          onChange={(e) => {
            const amount = e.target.value;

            if (!amount || amount.match(/^[0-9]\d*(\.\d{0,2})?$/)) {
              setMaxPriceText(amount);
            }
          }}
          onBlur={() => {
            const parsedAmount = parseFloat(maxPriceText);
            setMaxPrice(isNaN(parsedAmount) ? 0 : parsedAmount);
          }}
        /> */}
        {/* <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select> */}
        <DropDown
          options={[
            "All",
            "500.00+",
            "250.00 - 500.00",
            "100.00 - 250.00",
            "25.00 - 100.00",
            "10.00 - 25.00",
            "5.00 - 10.00",
            "0.50 - 5.00",
          ]}
          placeholder="Price Range"
          onOptionSelected={handlePriceRange}
          showChevron
          className="price-range-dropdown"
        >
          {priceRange}
        </DropDown>
        <DropDown
          options={["Ascending", "Descending"]}
          placeholder="Rows"
          onOptionSelected={(order) =>
            setSortOrder(order as "Ascending" | "Descending")
          }
          showChevron
        >
          {sortOrder}
        </DropDown>
      </div>

      {skins.length > 0 ? (
        <div className="skins-list">
          {displayedSkins.map((skin) => (
            <SkinCard
              key={`${skin.id}${skin.price}${skin.name}`}
              skin={skin}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              inCart={false}
            />
          ))}
        </div>
      ) : (
        <div>Loading</div>
      )}

      {/* Invisible div for triggering the intersection observer */}
      <div ref={observerRef} className="observer-div" />
    </div>
  );
};

export { Market };
