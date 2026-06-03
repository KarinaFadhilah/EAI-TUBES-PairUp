import React, { useState } from 'react';

function Header({ currentView, searchValue, onSearchChange, onProfileClick, applications = [], onRespondToApplication }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingApps = applications.filter(a => a.status === 'PENDING');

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
        
        <div style={{ position: 'relative' }}>
          <button className="icon-action-btn" onClick={() => setShowNotifications(!showNotifications)}>
            <div style={{ position: 'relative' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              {pendingApps.length > 0 && (
                <span style={{ position: 'absolute', top: '-4px', right: '-4px', width: '10px', height: '10px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid white' }}></span>
              )}
            </div>
          </button>

          {showNotifications && (
            <div className="animate-fade-in" style={{ position: 'absolute', top: '120%', right: 0, width: '320px', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)', zIndex: 50, padding: '1rem' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                Notifications
                <span style={{ backgroundColor: '#f3f4f6', color: '#4b5563', padding: '0.1rem 0.5rem', borderRadius: '10px', fontSize: '0.75rem' }}>{pendingApps.length} New</span>
              </h4>
              
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {pendingApps.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: '#6b7280', textAlign: 'center', margin: '1rem 0' }}>No new notifications.</p>
                ) : (
                  pendingApps.map(app => (
                    <div key={app.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #f3f4f6' }}>
                      <div style={{ backgroundColor: '#e0e7ff', padding: '0.5rem', borderRadius: '8px', color: '#4f46e5', flexShrink: 0 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#1f2937', lineHeight: 1.4 }}>
                          {app.type === 'INVITATION' ? (
                            <>You have been invited to join <strong>{app.team?.teamName || 'a team'}</strong>.</>
                          ) : (
                            <><strong>{app.user?.name || 'Someone'}</strong> wants to join your team <strong>{app.team?.teamName || ''}</strong>.</>
                          )}
                        </p>
                        {app.message && <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.25rem', fontStyle: 'italic' }}>"{app.message}"</p>}
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                          <button className="btn-accept" style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }} onClick={() => { if(onRespondToApplication) onRespondToApplication(app.id, true); }}>Accept</button>
                          <button className="btn-decline" style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }} onClick={() => { if(onRespondToApplication) onRespondToApplication(app.id, false); }}>Decline</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <img 
          src={`https://ui-avatars.com/api/?name=Profile&background=random&color=fff`} 
          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', cursor: 'pointer', border: '2px solid #8B5CF6' }} 
          alt="User profile"
          onClick={onProfileClick}
        />
      </div>
    </header>
  );
}

export default Header;
