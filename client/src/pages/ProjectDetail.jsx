import React, { useState } from 'react';

function ProjectDetail({ 
  project, 
  currentUser, 
  teams,
  onBack,
  onApplyToJoin,
  onCreateTeam
}) {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
  const [applyMessage, setApplyMessage] = useState('');
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [newTeamName, setNewTeamName] = useState('');

  const getDaysLeft = (deadline) => {
    if (!deadline) return 'No deadline set';
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Due Today';
    return `${diff} days left`;
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'OPEN': return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'SUBMITTED': return { backgroundColor: '#dbeafe', color: '#1e40af' };
      case 'IN_PROGRESS': return { backgroundColor: '#fef3c7', color: '#92400e' };
      default: return { backgroundColor: '#f3f4f6', color: '#4b5563' };
    }
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!selectedTeamId) return;
    onApplyToJoin(selectedTeamId, applyMessage);
    setShowApplyModal(false);
    setApplyMessage('');
    setSelectedTeamId('');
  };

  const handleCreateTeam = (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    onCreateTeam(newTeamName, project.id);
    setShowCreateTeamModal(false);
    setNewTeamName('');
  };

  if (!project) return null;

  const projectTeams = teams.filter(t => t.projectId === project.id || (t.teamName.includes(project.title.split(' ')[0]))); // Fallback logic for mock teams

  return (
    <div className="animate-fade-in">
      <button 
        className="btn-flat" 
        onClick={onBack}
        style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Projects
      </button>

      <div className="project-detail-layout">
        {/* Main Content */}
        <div className="project-detail-main">
          <div className="card" style={{ padding: '2rem' }}>
            <div className="card-header-pills" style={{ marginBottom: '1.25rem' }}>
              <span className="sprint-badge" style={{ ...getStatusStyle(project.status), padding: '0.3rem 0.85rem', borderRadius: '8px', fontWeight: 600, fontSize: '0.8rem' }}>
                {project.status || 'OPEN'}
              </span>
              {project.category && <span className="sprint-badge grey">{project.category}</span>}
            </div>

            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem', color: '#111827' }}>{project.title}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: '#6b7280' }}>
              {project.deadline && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {getDaysLeft(project.deadline)}
                </span>
              )}
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                </svg>
                {(project.members || []).length} members
              </span>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h3 className="profile-section-title" style={{ marginBottom: '0.75rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>
                </svg>
                Description
              </h3>
              <p style={{ color: '#4b5563', lineHeight: 1.7, fontSize: '0.95rem' }}>{project.description}</p>
            </div>

            {project.requiredSkills && project.requiredSkills.length > 0 && (
              <div>
                <h3 className="profile-section-title" style={{ marginBottom: '0.75rem' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><path d="m9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  Required Skills
                </h3>
                <div className="pill-tags-grid">
                  {project.requiredSkills.map((skill, i) => (
                    <span key={i} className="pill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {/* List of Teams already joined */}
            <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className="profile-section-title" style={{ margin: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  Teams Participated ({projectTeams.length})
                </h3>
              </div>

              {projectTeams.length === 0 ? (
                <p style={{ color: '#6b7280', fontSize: '0.9rem', fontStyle: 'italic' }}>No teams have joined this project yet. Be the first!</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {projectTeams.map(team => (
                    <div key={team.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '12px', backgroundColor: '#f9fafb' }}>
                      <div>
                        <h4 style={{ fontWeight: 600, fontSize: '1rem', color: '#111827', marginBottom: '0.25rem' }}>{team.teamName}</h4>
                        <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>Leader: {team.leader?.name || 'Unknown'}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                          {(team.members || []).length} / 5
                        </span>
                        <button 
                          className="btn-flat" 
                          style={{ padding: '0.35rem 0.85rem', fontSize: '0.75rem', borderRadius: '8px' }}
                          onClick={() => { setSelectedTeamId(team.id); setShowApplyModal(true); }}
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="project-detail-sidebar">
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', color: '#111827' }}>Join This Project</h3>
            
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Interested in this project? Apply to join an existing team or create your own team.
            </p>

            <button 
              className="btn-primary" 
              style={{ width: '100%', borderRadius: '12px', marginBottom: '0.75rem' }}
              onClick={() => setShowApplyModal(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}>
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              Apply to Join Team
            </button>

            <button 
              className="btn-flat" 
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border-color)', fontWeight: 600 }}
              onClick={() => setShowCreateTeamModal(true)}
            >
              + Create New Team
            </button>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>Project Info</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9ca3af' }}>Status</span>
                <span style={{ fontWeight: 600, color: '#111827' }}>{project.status || 'OPEN'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9ca3af' }}>Category</span>
                <span style={{ fontWeight: 600, color: '#111827' }}>{project.category || 'General'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9ca3af' }}>Deadline</span>
                <span style={{ fontWeight: 600, color: '#111827' }}>{project.deadline || 'Not set'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9ca3af' }}>Members</span>
                <span style={{ fontWeight: 600, color: '#111827' }}>{(project.members || []).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2>Apply to Join Team</h2>
              <button className="btn-close" onClick={() => setShowApplyModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleApply}>
              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Select Team</label>
                <select 
                  className="form-input" 
                  style={{ paddingLeft: '1rem', height: '44px' }}
                  value={selectedTeamId}
                  onChange={(e) => setSelectedTeamId(e.target.value)}
                  required
                >
                  <option value="">Choose a team...</option>
                  {projectTeams.map(team => (
                    <option key={team.id} value={team.id}>
                      {team.teamName} (Leader: {team.leader?.name || 'Unknown'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Message (Optional)</label>
                <textarea 
                  className="form-input" 
                  style={{ paddingLeft: '1rem', minHeight: '80px', paddingTop: '0.5rem' }} 
                  placeholder="Tell the team leader why you'd be a great fit..."
                  value={applyMessage}
                  onChange={(e) => setApplyMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', borderRadius: '10px' }}>
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateTeamModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2>Create New Team</h2>
              <button className="btn-close" onClick={() => setShowCreateTeamModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleCreateTeam}>
              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Team Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. Team Alpha"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', borderRadius: '10px' }}>
                Create Team & Join Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectDetail;
