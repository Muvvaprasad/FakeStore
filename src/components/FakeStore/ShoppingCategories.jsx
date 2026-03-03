import axios from "axios";
import { useCallback, useContext, useEffect, useState } from "react";
import { SearchContext } from "./ShoppingIndex";

export function ShoppingCategories() {
  const [categories, setCategories] = useState([]);
  const { category, setCategory } = useContext(SearchContext);

  const LoadCategories = useCallback(() => {
    axios
      .get("https://fakestoreapi.com/products/categories")
      .then((res) => {
        setCategories(["all", ...res.data]);
      });
  }, []);

  useEffect(() => {
    LoadCategories();
  }, [LoadCategories]);

  return (
    <div className="">
      <div className="">

        {/* Label */}
        <label className="form-label fw-semibold">
          Select Category
        </label>

        {/* Dropdown */}
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.toUpperCase()}
            </option>
          ))}
        </select>

      </div>
    </div>
  );
}