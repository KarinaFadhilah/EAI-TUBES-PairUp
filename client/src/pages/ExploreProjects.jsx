import React from 'react';

function ExploreProjects({ 
  projects, 
  projectSearch, 
  setProjectSearch,
  projectCategoryFilter, 
  setProjectCategoryFilter,
  onProjectClick,
  onCreateProjectClick,
  onUpdateProject,
  onDeleteProject,
  users,
  currentUser
}) {
  const categories = ['All', ...new Set(projects.filter(p => p.category).map(p => p.category))];

  const filteredProjects = projects.filter(p => {
    const matchesSearch = 
      p.title.toLowerCase().includes(projectSearch.toLowerCase()) || 
      p.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
      (p.requiredSkills || []).some(s => s.toLowerCase().includes(projectSearch.toLowerCase()));
    const matchesCategory = projectCategoryFilter === 'All' || p.category === projectCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return 'green';
      case 'SUBMITTED': return 'blue';
      case 'IN_PROGRESS': return 'orange';
      default: return 'grey';
    }
  };

  const getDaysLeft = (deadline) => {
    if (!deadline) return null;
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Due Today';
    return `${diff}d left`;
  };

  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Explore Projects</h1>
        <p>Discover open competitions, research projects, and collaboration opportunities from the community.</p>
      </header>

      <div className="collab-filter-row" style={{ marginBottom: '1.5rem' }}>
        <div className="pills-group" style={{ backgroundColor: 'transparent' }}>
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`pill-filter-btn ${projectCategoryFilter === cat ? 'active' : ''}`}
              style={{ borderRadius: '12px' }}
              onClick={() => setProjectCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="search-input-wrapper">
            <span className="search-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search projects, skills..." 
              value={projectSearch}
              onChange={(e) => setProjectSearch(e.target.value)}
              style={{ paddingLeft: '2.5rem', width: '240px' }}
            />
          </div>

          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '0.55rem 1.25rem', borderRadius: '12px', fontSize: '0.85rem' }}
            onClick={onCreateProjectClick}
          >
            + New Project
          </button>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#9ca3af' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem', opacity: 0.5 }}>
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>No projects found</h3>
          <p>Try adjusting your search or create a new project to get started.</p>
        </div>
      ) : (
        <div className="explore-projects-grid">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="explore-project-card"
              onClick={() => onProjectClick(project)}
            >
              <div className="explore-card-header">
                <div className="card-header-pills">
                  <span className={`sprint-badge ${getStatusColor(project.status)}`}>{project.status || 'OPEN'}</span>
                  {project.category && <span className="sprint-badge grey">{project.category}</span>}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {getDaysLeft(project.deadline) && (
                    <span className="explore-card-deadline">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {getDaysLeft(project.deadline)}
                    </span>
                  )}
                  {currentUser && currentUser.id === project.creatorId && (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button 
                        className="btn-icon-small"
                        onClick={(e) => {
                          e.stopPropagation();
                          const newTitle = prompt('New Title:', project.title);
                          if (!newTitle) return;
                          const newDesc = prompt('New Description:', project.description);
                          if (!newDesc) return;
                          onUpdateProject(project.id, { title: newTitle, description: newDesc });
                        }}
                        style={{ padding: '4px', background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                        title="Edit Project"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                      <button 
                        className="btn-icon-small"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project.id);
                        }}
                        style={{ padding: '4px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                        title="Delete Project"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <h3 className="explore-card-title">{project.title}</h3>
              <p className="explore-card-desc">{project.description}</p>

              {project.requiredSkills && project.requiredSkills.length > 0 && (
                <div className="explore-card-skills">
                  {project.requiredSkills.slice(0, 4).map((skill, i) => (
                    <span key={i} className={`collab-card-tag ${i === 0 ? 'purple' : i === 1 ? 'pink' : 'grey'}`}>{skill}</span>
                  ))}
                  {project.requiredSkills.length > 4 && (
                    <span className="collab-card-tag grey">+{project.requiredSkills.length - 4}</span>
                  )}
                </div>
              )}

              <div className="explore-card-footer">
                <span className="explore-card-members">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  </svg>
                  {(project.members || []).length} members
                </span>
                <button className="btn-accept" style={{ padding: '0.35rem 1rem', borderRadius: '8px', fontSize: '0.75rem' }}>
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExploreProjects;
