import React from 'react';

function Sidebar({ currentView, setCurrentView, currentUser, profileHeadline, onLogout, onCreateProjectClick }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-circle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
          </svg>
        </div>
        <div className="logo-info">
          <h3>Project Canvas</h3>
          <p>Collaborative Studio</p>
        </div>
      </div>

      <button className="btn-sidebar-action" onClick={onCreateProjectClick}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Create Project
      </button>

      <nav className="sidebar-nav">
        <button className={`sidebar-link ${currentView === 'DASHBOARD' ? 'active' : ''}`} onClick={() => setCurrentView('DASHBOARD')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="7" height="9" x="3" y="3" rx="1"/>
            <rect width="7" height="5" x="14" y="3" rx="1"/>
            <rect width="7" height="9" x="14" y="12" rx="1"/>
            <rect width="7" height="5" x="3" y="16" rx="1"/>
          </svg>
          Dashboard
        </button>

        <button className={`sidebar-link ${currentView === 'EXPLORE_PROJECTS' || currentView === 'PROJECT_DETAIL' ? 'active' : ''}`} onClick={() => setCurrentView('EXPLORE_PROJECTS')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          Explore Projects
        </button>

        <button className={`sidebar-link ${currentView === 'TEAMS' ? 'active' : ''}`} onClick={() => setCurrentView('TEAMS')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          Explore Teams
        </button>
        
        <button className={`sidebar-link ${currentView === 'PROJECTS' ? 'active' : ''}`} onClick={() => setCurrentView('PROJECTS')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
          Workspace
        </button>
        
        <button className={`sidebar-link ${currentView === 'COLLABORATORS' || currentView === 'MATCHMAKING' ? 'active' : ''}`} onClick={() => setCurrentView('COLLABORATORS')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          Collaborators
        </button>
        
        <button className={`sidebar-link ${currentView === 'EDIT_PROFILE' || currentView === 'PUBLIC_PROFILE' ? 'active' : ''}`} onClick={() => setCurrentView('PUBLIC_PROFILE')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="12" cy="10" r="3"/>
            <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/>
          </svg>
          Profiles
        </button>
      </nav>

      <div className="sidebar-user-footer">
        <img 
          className="sidebar-user-avatar" 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" 
          alt="Alex Johnson" 
          style={{ cursor: 'pointer' }}
          onClick={() => setCurrentView('PUBLIC_PROFILE')}
        />
        <div className="sidebar-user-info" style={{ cursor: 'pointer' }} onClick={() => setCurrentView('PUBLIC_PROFILE')}>
          <h4>{currentUser ? currentUser.name : 'Alex Johnson'}</h4>
          <p>{profileHeadline}</p>
        </div>
        <button 
          onClick={onLogout} 
          style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
          title="Logout"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
