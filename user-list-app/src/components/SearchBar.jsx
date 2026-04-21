import { useState } from "react";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    const val = e.target.value;
    setValue(val);

    console.log("Typing:", val);

    // ✅ SAFE CALL
    if (onSearch) {
      onSearch(val);
    }
  };

  return (
    <input
      type="text"
      placeholder="Search users..."
      value={value}
      onChange={handleChange}
      className="search-bar"
    />
  );
}

export default SearchBar;