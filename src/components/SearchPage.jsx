import React, { useState } from 'react';
import './SearchPage.css';

const SearchPage = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // search logic here
  };

  return (
    <div className="search-page">
      <div className="search-hero">

        <div className="hero-logo">CINEPHILE</div>
        <p className="hero-slogan">Track movies that move you</p>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-bar">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search by title, director, or genre..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              autoFocus
            />
            {query && (
              <button type="button" className="clear-btn" onClick={() => setQuery('')}>✕</button>
            )}
          </div>
          <button type="submit" className="search-submit">Search</button>
        </form>

      </div>
    </div>
  );
};

export default SearchPage;