import React, { useEffect, useState } from "react";
import axios from "axios";

// Define types for items
interface Item {
  id: string;
  name: string;
  price: number;
  image: string;
}

const InventoryPage: React.FC = () => {
  // States for items, search, and selected items
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [orderByDescending, setOrderByDescending] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch items from the database with pagination
  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/items", {
          params: {
            page: currentPage,
            search: searchInput,
            minPrice,
            order: orderByDescending ? "desc" : "asc",
          },
        });
        setItems(response.data.items);
        setFilteredItems(response.data.items); // Initially set filtered items to all fetched items
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [currentPage, searchInput, minPrice, orderByDescending]);

  // Handle item selection
  const handleSelectItem = (item: Item) => {
    setSelectedItems((prevSelected) => [...prevSelected, item]);
  };

  // Handle item deselection
  const handleDeselectItem = (itemId: string) => {
    setSelectedItems((prevSelected) =>
      prevSelected.filter((selectedItem) => selectedItem.id !== itemId)
    );
  };

  // Handle filtering of items
  const handleFilterItems = () => {
    let updatedItems = [...items];

    if (minPrice !== "") {
      updatedItems = updatedItems.filter((item) => item.price >= minPrice);
    }

    if (searchInput) {
      updatedItems = updatedItems.filter((item) =>
        item.name.toLowerCase().includes(searchInput.toLowerCase())
      );
    }

    if (orderByDescending) {
      updatedItems.sort((a, b) => b.price - a.price);
    } else {
      updatedItems.sort((a, b) => a.price - b.price);
    }

    setFilteredItems(updatedItems);
  };

  // Apply filters when input changes
  useEffect(() => {
    handleFilterItems();
  }, [searchInput, minPrice, orderByDescending, items]);

  // Render component
  return (
    <div className="inventory-page">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for items..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) =>
            setMinPrice(e.target.value ? parseInt(e.target.value, 10) : "")
          }
        />
        <button onClick={() => setOrderByDescending(!orderByDescending)}>
          {orderByDescending ? "Descending" : "Ascending"}
        </button>
      </div>

      <div className="items-container">
        {loading ? (
          <p>Loading...</p>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`inventory-item ${
                selectedItems.some(
                  (selectedItem) => selectedItem.id === item.id
                )
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                selectedItems.some(
                  (selectedItem) => selectedItem.id === item.id
                )
                  ? handleDeselectItem(item.id)
                  : handleSelectItem(item)
              }
            >
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>${item.price.toFixed(2)}</p>
            </div>
          ))
        )}
      </div>

      <div className="pagination-controls">
        <button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}>
          Previous
        </button>
        <button onClick={() => setCurrentPage((prev) => prev + 1)}>Next</button>
      </div>

      <div className="selected-items">
        <h3>Selected Items</h3>
        <button onClick={() => setSelectedItems([])}>Deselect All</button>
        {selectedItems.map((item) => (
          <div key={item.id} className="selected-item">
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>${item.price.toFixed(2)}</p>
            <button onClick={() => handleDeselectItem(item.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export { InventoryPage };
