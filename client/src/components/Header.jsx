import React from 'react';

function Header({ currentView, searchValue, onSearchChange, onProfileClick }) {
  const getSearchPlaceholder = () => {
    if (currentView === 'COLLABORATORS') return 'Search collaborators...';
    if (currentView === 'MATCHMAKING') return 'Search teammates...';
    return 'Search across canvas...';
  };

  return (
    <header className="global-header">
      <div className="search-input-wrapper">
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </span>
        <input 
          type="text" 
          className="form-input" 
          placeholder={getSearchPlaceholder()}
          value={searchValue} 
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      
      <div className="header-actions">
        <button className="icon-action-btn" style={{ fontWeight: 600, fontSize: '0.85rem' }}>EXPLORE</button>
        <button className="icon-action-btn" style={{ fontWeight: 600, fontSize: '0.85rem' }}>RESOURCES</button>
        <button className="icon-action-btn" onClick={() => alert('Zero unread notifications.')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
        <img 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" 
          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', cursor: 'pointer', border: '2px solid #8B5CF6' }} 
          alt="User profile"
          onClick={onProfileClick}
        />
      </div>
    </header>
  );
}

export default Header;
