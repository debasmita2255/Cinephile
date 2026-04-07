import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const links = [
    { to: '/search', label: 'Search' },
    { to: '/watchlist', label: 'Watchlist' },
    { href: 'https://github.com/yourusername/cinephile', label: 'GitHub' },
  ];

  return (
    <nav className="navbar">
      <span className="logo">Cinephile</span>

      <ul className="navbar-links">
        {links.map(({ to, href, label }) => (
          <li key={label}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="nav-item">{label}</a>
            ) : (
              <Link to={to} className={`nav-item ${location.pathname === to ? 'active' : ''}`}>{label}</Link>
            )}
          </li>
        ))}
      </ul>

      <div className="navbar-right">
        <span className="nav-clock">{time}</span>
        <Link to="/logout" className="logout-btn">Logout</Link>
      </div>
    </nav>
  );
};

export default Navbar;