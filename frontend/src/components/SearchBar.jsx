import React from "react";
import { FiSearch, FiX } from "react-icons/fi";
import "../styles/search.css";

/**
 * SearchBar
 * props:
 *  - value: string
 *  - onChange: (value: string) => void
 *  - placeholder: string (optional)
 */
const SearchBar = ({ value, onChange, placeholder }) => {
  return (
    <div className="search-bar">
      <FiSearch />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Search by name or URL..."}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
