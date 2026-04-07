import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import SearchPage from './components/SearchPage';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/watchlist" element={<h1>Watchlist Page</h1>} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;