import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input);
      setInput('');
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter city name..."
        className="search-input"
        disabled={loading}
      />
      <button 
        type="submit" 
        className="search-btn" 
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Search'}
      </button>
    </form>
  );
};

export default SearchBar;
