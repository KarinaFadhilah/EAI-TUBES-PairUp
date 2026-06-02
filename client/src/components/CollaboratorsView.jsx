import React from 'react';

function CollaboratorsView({ 
  collaboratorsData, 
  collabSearch, 
  collabFilter, 
  setCollabFilter, 
  collabAvailableOnly, 
  setCollabAvailableOnly, 
  onFindMatchClick,
  onInboxRedirect 
}) {
  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Collaborators</h1>
        <p>Discover and connect with talented peers across disciplines. Build your dream team for the next big project.</p>
      </header>

      {/* Filter Row with Tabs */}
      <div className="collab-filter-row">
        <div className="pills-group" style={{ backgroundColor: 'transparent' }}>
          {['All Disciplines', 'Design', 'Engineering', 'Data Science', 'Business'].map(tab => (
            <button 
              key={tab} 
              className={`pill-filter-btn ${collabFilter === tab ? 'active' : ''}`} 
              style={{ borderRadius: '12px' }}
              onClick={() => setCollabFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button 
            className={`available-select-wrapper`} 
            onClick={() => setCollabAvailableOnly(!collabAvailableOnly)}
            style={{ border: collabAvailableOnly ? '1px solid #10b981' : '1px solid var(--border-color)' }}
          >
            <span className={`dot-indicator ${collabAvailableOnly ? 'green' : 'grey'}`}></span>
            Available Now
          </button>

          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '0.5rem 1.25rem', borderRadius: '12px', fontSize: '0.85rem' }} 
            onClick={onFindMatchClick}
          >
            ⚡ Find Match
          </button>
        </div>
      </div>

      <div className="collab-directory-grid">
        {collaboratorsData
          .filter(c => {
            const matchesSearch = c.name.toLowerCase().includes(collabSearch.toLowerCase()) || 
                                c.title.toLowerCase().includes(collabSearch.toLowerCase()) || 
                                c.skills.some(s => s.toLowerCase().includes(collabSearch.toLowerCase()));
            const matchesDiscipline = collabFilter === 'All Disciplines' || c.discipline === collabFilter;
            const matchesAvailability = !collabAvailableOnly || c.status === 'green';
            return matchesSearch && matchesDiscipline && matchesAvailability;
          })
          .map(collab => (
            <div key={collab.id} className="collab-profile-card">
              <button className="bookmark-btn" onClick={() => alert(`${collab.name} saved to bookmarks!`)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>

              <div className="collab-card-avatar-wrapper">
                <img className="collab-card-avatar" src={collab.avatar} alt={collab.name} />
                <span className={`collab-card-status-dot ${collab.status === 'green' ? 'green' : collab.status === 'orange' ? 'orange' : 'grey'}`}></span>
              </div>

              <h3 className="collab-card-name">{collab.name}</h3>
              <p className="collab-card-title">{collab.title}</p>
              
              <div className="collab-card-school">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                {collab.school}
              </div>

              <div className="collab-card-tags">
                {collab.skills.map((skill, i) => (
                  <span key={i} className={`collab-card-tag ${i === 0 ? 'purple' : i === 1 ? 'pink' : 'grey'}`}>{skill}</span>
                ))}
              </div>

              <div className="collab-card-footer">
                <span className="collab-card-projects">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                  {collab.projectsCount} Projects
                </span>

                <button className="btn-accept" style={{ padding: '0.4rem 1rem', borderRadius: '8px', fontSize: '0.75rem' }} onClick={onInboxRedirect}>
                  View Profile
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default CollaboratorsView;
