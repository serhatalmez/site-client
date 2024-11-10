import { useEffect, useState, useRef } from "react";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { SkinsbackSkin } from "@/features/skinsback/types";
import { SkinCard } from "@/app/skinsback/components/Market/SkinCard";
import "@/app/skinsback/components/Market/Market.scss";
import { DropDown } from "@/components/DropDown";
import { FaCartArrowDown } from "react-icons/fa";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useAppContext } from "@/contexts/AppContext";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

const Market = () => {
  const {
    skins,
    addToCart,
    removeFromCart,
    setSearch,
    setMinPrice,
    setMaxPrice,
    setPage,
    sort,
    setSort,
    setGame,
    game,
  } = useSkinsbackContext();
  const { isMobile } = useAppContext();
  const [nameFilter, setNameFilter] = useState("");
  const debouncedSearchTerm = useDebounce(nameFilter, 300);

  const [priceRange, setPriceRange] = useState<string>("All");
  const { openedModals, toggleModal } = useModalContext();

  const observerRef = useRef<HTMLDivElement | null>(null);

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
      case "0.00 - 5.00":
        setMinPrice(0);
        setMaxPrice(5);
        break;
    }
  };

  useEffect(() => {
    if (skins.length === 0 && !game) {
      setGame("cs2");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skins, game]);

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  useEffect(() => {
    if (debouncedSearchTerm) {
      setSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, setSearch]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && skins.length > 0) {
          loadMore();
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
  }, [skins]);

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
        <div className="input-group gradient-border">
          <label className="gradient-border">Item Name</label>
          <input
            type="text"
            placeholder="Search for items..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            onBlur={(e) => setSearch(e.target.value)}
          />
        </div>
        <DropDown
          options={[
            "All",
            "500.00+",
            "250.00 - 500.00",
            "100.00 - 250.00",
            "25.00 - 100.00",
            "10.00 - 25.00",
            "5.00 - 10.00",
            "0.00 - 5.00",
          ]}
          placeholder="Price Range"
          onOptionSelected={handlePriceRange}
          showChevron={true}
          className="price-range-dropdown"
        >
          {priceRange}
        </DropDown>
        <DropDown
          options={["asc", "desc"]}
          placeholder="Rows"
          onOptionSelected={(order) => setSort(order)}
          showChevron={true}
        >
          {sort === "asc" ? "Ascending" : "Descending"}
        </DropDown>
      </div>

      {skins.length > 0 ? (
        <>
          <div className="skins-list">
            {skins.map((skin) => (
              <SkinCard
                key={`${skin.id}${skin.price}${skin.name}`}
                skin={skin}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                inCart={false}
              />
            ))}
          </div>

          <div ref={observerRef} className="observer-div" />
        </>
      ) : (
        <div>Loading</div>
      )}
    </div>
  );
};

export { Market };
