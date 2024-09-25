import { useEffect, useState, useRef } from "react";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { SkinsbackSkin } from "@/features/skinsback/types";
import { SkinCard } from "@/app/skinsback/components/Market/SkinCard";
import "@/app/skinsback/components/Market/Market.scss";

const Market = () => {
  const { skins, addToCart, removeFromCart } = useSkinsbackContext();

  const [filteredSkins, setFilteredSkins] = useState<SkinsbackSkin[]>([]);
  const [displayedSkins, setDisplayedSkins] = useState<SkinsbackSkin[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [nameFilter, setNameFilter] = useState("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [minPriceText, setMinPriceText] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [maxPriceText, setMaxPriceText] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const ITEMS_PER_PAGE = 20;

  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const applyFilters = () => {
      let filtered = skins;

      if (nameFilter) {
        filtered = filtered.filter((skin) =>
          skin.name.toLowerCase().includes(nameFilter.toLowerCase())
        );
      }

      if (minPrice !== null && minPrice > 0) {
        filtered = filtered.filter((skin) => skin.price * 1.64 >= minPrice);
      }

      if (maxPrice !== null && maxPrice > 0) {
        filtered = filtered.filter((skin) => skin.price * 1.64 <= maxPrice);
      }

      filtered = filtered.sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price
      );

      setFilteredSkins(filtered);
      setDisplayedSkins(filtered.slice(0, ITEMS_PER_PAGE));
    };

    applyFilters();
  }, [skins, nameFilter, minPrice, maxPrice, sortOrder]);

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
      }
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
      <div className="filter-section">
        <input
          type="text"
          id="search"
          placeholder="Search for items..."
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        />
        <input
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
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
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
