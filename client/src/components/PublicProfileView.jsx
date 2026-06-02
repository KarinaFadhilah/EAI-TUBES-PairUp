import React from 'react';

function PublicProfileView({ currentUser, profileHeadline, profileAbout, profileSkills, onEditProfileClick }) {
  return (
    <div className="public-profile-layout animate-fade-in">
      {/* Left Card info */}
      <div className="profile-card-left">
        <div className="avatar-wrapper">
          <img 
            src={currentUser && currentUser.email === 'alex@stanford.edu' ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150" : "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150"} 
            className="avatar-image" 
            alt={currentUser ? currentUser.name : "Alex Johnson"} 
          />
        </div>

        <h2>{currentUser ? currentUser.name : "Alex Johnson"}</h2>
        <div className="headline">{profileHeadline}</div>

        <div className="badge-uni">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
          {currentUser ? currentUser.university : "Stanford University"}
        </div>

        <p className="bio">{profileAbout}</p>

        <button className="btn-profile-connect" onClick={() => alert(`Connection request sent to ${currentUser ? currentUser.name : 'Alex'}!`)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          Connect
        </button>

        <button className="btn-profile-action-flat" onClick={() => alert('Downloading resume...')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download Resume
        </button>

        <div className="profile-socials-row">
          <span className="profile-social-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/></svg></span>
          <span className="profile-social-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
          <span className="profile-social-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
        </div>
        
        <button className="btn-primary" style={{ marginTop: '2rem', padding: '0.6rem' }} onClick={onEditProfileClick}>
          Edit Profile
        </button>
      </div>

      {/* Right details */}
      <div className="profile-details-right">
        
        {/* Card: Skills */}
        <section className="card" style={{ padding: '2rem', marginBottom: 0 }}>
          <h3 className="profile-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Skills & Expertise
          </h3>
          <div className="pill-tags-grid">
            {profileSkills.map((s, idx) => (
              <span key={idx} className="pill-tag">{s}</span>
            ))}
            {profileSkills.length === 0 && <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>No skills specified.</span>}
          </div>
        </section>

        {/* Card: Projects Portfolio */}
        <section className="card" style={{ padding: '2rem', marginBottom: 0 }}>
          <h3 className="profile-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            Portfolio Projects
          </h3>
          
          <div className="portfolio-grid">
            <div className="portfolio-card">
              <div className="portfolio-img-wrapper" style={{ background: 'linear-gradient(135deg, #a5b4fc 0%, #818cf8 100%)' }}>
                <span className="portfolio-badge case-study">Case Study</span>
              </div>
              <div className="portfolio-card-content">
                <h3>Lumina Design System</h3>
                <p>A scalable component library crafted for cross-platform visual harmony and design compliance.</p>
                <div className="portfolio-role">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                  Lead Designer
                </div>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-img-wrapper" style={{ background: 'linear-gradient(135deg, #fbcfe8 0%, #f472b6 100%)' }}>
                <span className="portfolio-badge live-app">Live App</span>
              </div>
              <div className="portfolio-card-content">
                <h3>Project Canvas</h3>
                <p>An academic collaboration hub helping researchers form, synchronize, and submit project teams.</p>
                <div className="portfolio-role">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"></svg>
                  Frontend Developer & UI
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Card: Education */}
        <section className="card" style={{ padding: '2rem', marginBottom: 0 }}>
          <h3 className="profile-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
            Education
          </h3>
          <div className="education-card">
            <div className="education-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18M10 6h4M10 10h4M10 14h4M10 18h4"/></svg>
            </div>
            <div className="education-content">
              <h3>{currentUser ? currentUser.university : "Stanford University"}</h3>
              <p>B.S. in Product Design, Minor in Computer Science</p>
              <div className="education-meta">Expected Graduation: May 2025</div>
              
              <div className="coursework-title">Relevant Coursework</div>
              <div className="coursework-grid">
                <div className="coursework-item">Human-Computer Interaction</div>
                <div className="coursework-item">Data Visualization</div>
                <div className="coursework-item">Design Thinking</div>
                <div className="coursework-item">Web Applications</div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default PublicProfileView;
