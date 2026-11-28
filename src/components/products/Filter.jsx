import {
  FormControl,
  Button,
  InputLabel,
  MenuItem,
  Select,
  Tooltip,
} from "@mui/material";

import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowUp, FiRefreshCw, FiSearch } from "react-icons/fi";

import { useSearchParams } from "react-router-dom";

const Filter = ({categories}) => {
 

  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState(
    searchParams.get("category") || "all",
  );

  const [sortOrder, setSortOrder] = useState(
    searchParams.get("sortOrder") || "asc",
  );

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("keyword") || "",
  );

  // Keep filter state synchronized with URL
  useEffect(() => {
    setCategory(searchParams.get("category") || "all");
    setSortOrder(searchParams.get("sortOrder") || "asc");
    setSearchTerm(searchParams.get("keyword") || "");
  }, [searchParams]);

  // Category selection
  const handleCategoryChange = (event) => {
    const selectedCategory = event.target.value;

    setCategory(selectedCategory);

    const params = new URLSearchParams(searchParams);

    if (selectedCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", selectedCategory);
    }

    setSearchParams(params);
  };

  // Toggle sorting
  const toggleSortOrder = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";

    setSortOrder(newOrder);

    const params = new URLSearchParams(searchParams);
    params.set("sortOrder", newOrder);

    setSearchParams(params);
  };

  // Search with debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);

      if (searchTerm.trim()) {
        params.set("keyword", searchTerm.trim());
      } else {
        params.delete("keyword");
      }

      if (params.toString() !== searchParams.toString()) {
        setSearchParams(params);
      }
    }, 700);

    return () => clearTimeout(handler);
  }, [searchTerm, searchParams, setSearchParams]);

  // Clear filters
  const handleClearFilters = () => {
    setCategory("all");
    setSortOrder("asc");
    setSearchTerm("");
    setSearchParams({});
  };

  return (
    <div className="flex lg:flex-row flex-col-reverse lg:justify-between justify-center items-center gap-4">
      {/* SEARCH BAR */}
      <div className="relative flex items-center 2xl:w-[450px] sm:w-[450px] w-full">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          type="text"
          placeholder="Search Products"
          className="border border-gray-400 text-slate-800 rounded-md py-2 pl-10 pr-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1976d2]"
        />

        <FiSearch className="absolute left-3 text-slate-800" size={20} />
      </div>

      {/* CATEGORY AND SORTING */}
      <div className="flex sm:flex-row flex-col gap-4 items-center">
        <FormControl variant="outlined" size="small">
          <InputLabel id="category-select-label">Category</InputLabel>

          <Select
            labelId="category-select-label"
            value={category}
            onChange={handleCategoryChange}
            label="Category"
            className="min-w-[120px] text-slate-800"
          >
            <MenuItem value="all">All</MenuItem>

            {categories.map((item) => (
              <MenuItem key={item.categoryId} value={item.categoryName}>
                {item.categoryName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Tooltip title={`Sorted by product ID: ${sortOrder}`}>
          <Button
            variant="contained"
            className="flex items-center gap-2 h-10"
            onClick={toggleSortOrder}
          >
            Sort By
            {sortOrder === "asc" ? (
              <FiArrowUp size={20} />
            ) : (
              <FiArrowDown size={20} />
            )}
          </Button>
        </Tooltip>

        <button
          className="flex items-center gap-2 bg-rose-900 text-white px-3 py-2 rounded-md transition duration-300 ease-in shadow-md"
          onClick={handleClearFilters}
        >
          <FiRefreshCw />
          <span className="font-semibold">Clear Filter</span>
        </button>
      </div>
    </div>
  );
};

export default Filter;
