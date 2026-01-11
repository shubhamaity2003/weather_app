
import React, { useState } from 'react';
import Weather from './components/Weather';

const App = () => {
  const [city, setCity] = useState('London');
  const [input, setInput] = useState('');

  const handleInputChange = (e) => setInput(e.target.value);
  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setCity(input.trim());
      setInput('');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#ded3f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 350 }}>
        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ display: 'flex', width: '100%', marginBottom: 32 }}>
          <input
            type="text"
            placeholder="Search"
            value={input}
            onChange={handleInputChange}
            style={{
              flex: 1,
              padding: '0.7rem 1.2rem',
              borderRadius: 30,
              border: 'none',
              outline: 'none',
              fontSize: 18,
              marginRight: 12,
            }}
          />
          <button type="submit" style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: 'none',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
        </form>
        <Weather city={city} />
      </div>
    </div>
  );
};

export default App;