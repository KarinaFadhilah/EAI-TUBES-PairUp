import React from 'react';

function Matchmaking({ teammatesRecommendations, matchmakeSearch, onInviteMember, teams }) {
  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Find Teammates</h1>
        <p>Discover students with complimentary skills for your next project. Build your perfect collaborative studio.</p>
      </header>

      {teams && teams.length > 0 && (
        <div style={{ marginBottom: '1.5rem', padding: '1rem 1.5rem', borderRadius: '12px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span style={{ fontSize: '0.85rem', color: '#166534' }}>
            Inviting to: <strong>{teams[0].teamName}</strong> ({teams[0].members?.length || 1} members)
          </span>
        </div>
      )}

      <div className="matchmake-list">
        {teammatesRecommendations
          .filter(t => t.name.toLowerCase().includes(matchmakeSearch.toLowerCase()) || t.skills.some(s => s.toLowerCase().includes(matchmakeSearch.toLowerCase())))
          .map((rec, idx) => (
            <div key={idx} className="matchmake-card">
              <div className="matchmake-card-avatar-wrapper">
                <img className="matchmake-card-avatar" src={rec.avatar} alt={rec.name} />
                <span className={`collab-card-status-dot ${rec.active ? 'green' : 'grey'}`} style={{ bottom: 0, right: 0 }}></span>
              </div>

              <div className="matchmake-card-info">
                <div className="matchmake-card-name-row">
                  <h3 className="matchmake-card-name">{rec.name}</h3>
                  <span className="matchmake-card-uni">{rec.school}</span>
                </div>
                <p className="matchmake-card-quote">{rec.quote}</p>
                
                <div className="matchmake-card-tags">
                  {rec.skills.map((skill, i) => (
                    <span key={i} className={`matchmake-card-tag ${i === 0 ? 'teal' : i === 1 ? 'blue' : i === 2 ? 'orange' : 'pink'}`}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="matchmake-card-actions">
                <div className="matchmake-card-portfolio">
                  <p>Portfolio</p>
                  <h3>{rec.projects} Projects</h3>
                </div>
                
                <button className="btn-invite-gradient" onClick={() => {
                  if (onInviteMember && rec.id) {
                    onInviteMember(rec.id);
                  } else {
                    alert(`Invitation sent to ${rec.name}! (Register & create a team first for full API integration)`);
                  }
                }}>
                  + Invite
                </button>
              </div>
            </div>
          ))}

        {teammatesRecommendations.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af' }}>
            <p>No users found. Register more users to see teammate recommendations from the API.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Matchmaking;
