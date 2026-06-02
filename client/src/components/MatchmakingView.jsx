import React from 'react';

function MatchmakingView({ teammatesRecommendations, matchmakeSearch }) {
  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Find Teammates</h1>
        <p>Discover students with complimentary skills for your next project. Build your perfect collaborative studio.</p>
      </header>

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
                  alert(`Invitation sent to ${rec.name} to join your project Aura! Event triggered to RabbitMQ integration broker.`);
                }}>
                  + Invite
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default MatchmakingView;
