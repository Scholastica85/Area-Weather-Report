import React, { useState } from "react";
import { Search, Loader2 } from "lucide-react";

const SearchForm = ({ onSearch, loading }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city..."
        className="search-input"
      />
      <Search className="search-icon" size={20} />
      <button type="submit" disabled={loading} className="search-button">
        {loading ? <Loader2 size={20} className="animate-spin" /> : "Search"}
      </button>
    </form>
  );
};

export default SearchForm;
