/**
 * Controlled SearchBar component.
 * Props:
 * - `value` (string): current input value.
 * - `onChange` (fn): called with the new string when input changes.
 *
 * Renders a text input and a clear (×) button shown only when `value` is non-empty.
 */
import React from "react";

function SearchBar({ value, onChange }) {
  const handleChange = (e) => {
    if (typeof onChange === "function") onChange(e.target.value);
  };

  const handleClear = () => {
    if (typeof onChange === "function") onChange("");
  };

  return (
    <div className="searchbar">
      <input
        className="searchbar__input"
        type="text"
        placeholder="Search recipes..."
        value={value || ""}
        onChange={handleChange}
        aria-label="Search recipes"
      />

      {value && String(value).length > 0 && (
        <button
          type="button"
          className="searchbar__clear"
          aria-label="Clear search"
          onClick={handleClear}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
