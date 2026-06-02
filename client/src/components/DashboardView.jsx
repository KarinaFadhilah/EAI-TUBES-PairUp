import React from 'react';

function DashboardView({ sprintFilter, setSprintFilter, onViewProjectsClick }) {
  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Active Sprints</h1>
        <p>Your collaborative focus areas and upcoming deadlines.</p>
      </header>

      <div className="sprints-filter-row">
        <div className="pills-group">
          <button className={`pill-filter-btn ${sprintFilter === 'ALL' ? 'active' : ''}`} onClick={() => setSprintFilter('ALL')}>All</button>
          <button className={`pill-filter-btn ${sprintFilter === 'COMPETITIONS' ? 'active' : ''}`} onClick={() => setSprintFilter('COMPETITIONS')}>Competitions</button>
          <button className={`pill-filter-btn ${sprintFilter === 'INTERNAL' ? 'active' : ''}`} onClick={() => setSprintFilter('INTERNAL')}>Internal</button>
        </div>
      </div>

      <div className="sprints-grid">
        {/* Left Column: Two smaller cards */}
        <div className="sprints-col">
          {/* Sprint Card 1 */}
          <div className="premium-sprint-card">
            <div className="card-header-pills">
              <span className="sprint-badge purple">Design Hackathon</span>
              <span className="sprint-badge grey">UI/UX Design</span>
              <span className="card-three-dots">•••</span>
            </div>
            <h3 className="sprint-card-title">Sustainable Urban Futures UI</h3>
            <p className="sprint-card-desc">Spearheading the creation of a multi-modal transit interface aimed at improving accessibility...</p>
            
            <div className="sprint-card-footer">
              <div className="avatar-stack">
                <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" alt="" />
                <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" alt="" />
                <span className="avatar-stack-badge">+2</span>
              </div>

              <div className="progress-ring-wrapper">
                <svg className="progress-ring-svg" width="48" height="48">
                  <circle stroke="#e5e7eb" strokeWidth="3" fill="transparent" r="20" cx="24" cy="24" />
                  <circle stroke="#8b5cf6" strokeWidth="3" strokeDasharray="125" strokeDashoffset="40" fill="transparent" r="20" cx="24" cy="24" strokeLinecap="round" />
                </svg>
                <span className="progress-ring-text">4d</span>
              </div>
            </div>
          </div>

          {/* Sprint Card 3 */}
          <div className="premium-sprint-card">
            <div className="card-header-pills">
              <span className="sprint-badge grey">Drafting</span>
              <span className="sprint-badge grey">Hardware Architecture</span>
              <span className="card-three-dots">•••</span>
            </div>
            <h3 className="sprint-card-title">Neuromorphic Chips</h3>
            <p className="sprint-card-desc">Comprehensive literature review and architectural mapping of low-power neuromorphic...</p>
            
            <div className="sprint-card-footer">
              <div className="avatar-stack">
                <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=60&h=60" alt="" />
              </div>

              <div className="progress-ring-wrapper">
                <svg className="progress-ring-svg" width="48" height="48">
                  <circle stroke="#e5e7eb" strokeWidth="3" fill="transparent" r="20" cx="24" cy="24" />
                  <circle stroke="#ec4899" strokeWidth="3" strokeDasharray="125" strokeDashoffset="90" fill="transparent" r="20" cx="24" cy="24" strokeLinecap="round" />
                </svg>
                <span className="progress-ring-text">12d</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: One Large Sprint Card (Project Aura) */}
        <div className="sprints-col">
          <div className="premium-sprint-card" style={{ padding: '3rem' }}>
            <div className="card-header-pills" style={{ marginBottom: '2.5rem' }}>
              <span className="sprint-badge pink">Global Challenge</span>
              <span className="sprint-badge grey" style={{ backgroundColor: '#e5e7eb', color: '#4b5563' }}>ML Research</span>
              <span className="card-three-dots" style={{ fontSize: '1.25rem' }}>•••</span>
            </div>

            <h2 className="sprint-card-title large">Project Aura</h2>
            <p className="sprint-card-desc large">Engineering an intelligent ambient environment that adapts to academic workflows. We are leveraging distributed sensor networks and custom LLMs to optimize focus and resource accessibility in research labs.</p>
            
            <div className="sprint-highlight-section">
              <div>
                <div className="highlight-stat-label">Core Team</div>
                <div className="avatar-stack">
                  <img className="avatar-stack-img" style={{ width: '40px', height: '40px' }} src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" alt="" />
                  <img className="avatar-stack-img" style={{ width: '40px', height: '40px' }} src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60" alt="" />
                  <img className="avatar-stack-img" style={{ width: '40px', height: '40px' }} src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&h=60" alt="" />
                </div>
              </div>
              
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ textAlign: 'right' }}>
                  <div className="highlight-stat-label">Progress</div>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827' }}>85%</h4>
                </div>

                <div className="progress-ring-wrapper" style={{ width: '64px', height: '64px' }}>
                  <svg className="progress-ring-svg" width="64" height="64">
                    <circle stroke="#e5e7eb" strokeWidth="4.5" fill="transparent" r="26" cx="32" cy="32" />
                    <circle stroke="#4f46e5" strokeWidth="4.5" strokeDasharray="163" strokeDashoffset="25" fill="transparent" r="26" cx="32" cy="32" strokeLinecap="round" />
                  </svg>
                  <span className="progress-ring-text" style={{ color: '#4f46e5' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                      <line x1="4" y1="22" x2="4" y2="15"/>
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <div className="sprint-card-footer" style={{ marginTop: '2rem' }}>
              <button className="btn-primary" style={{ width: 'auto', padding: '0.85rem 2rem', borderRadius: '14px', fontSize: '0.95rem' }} onClick={onViewProjectsClick}>
                View Project Portal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardView;
