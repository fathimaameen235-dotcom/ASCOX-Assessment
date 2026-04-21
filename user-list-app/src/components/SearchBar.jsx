import { useState } from "react";

function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search users..."
      value={text}
      onChange={handleChange}
      style={{
        padding: "10px",
        width: "250px",
        marginBottom: "20px",
      }}
    />
  );
}

export default SearchBar;