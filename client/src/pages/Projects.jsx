import React, { useState } from 'react';

function Projects({ kanbanTasks, onMoveTask, onAddTaskClick, onCollaboratorsClick, onFinalSubmit, projectStatus, project, team, onUpdateTask, onDeleteTask, currentUser }) {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionLink, setSubmissionLink] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!submissionLink) return;
    onFinalSubmit(submissionLink);
    setShowSubmitModal(false);
  };

  const getDynamicAvatar = (name) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`;

  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1rem' }}>
        <div className="project-meta-info" style={{ marginBottom: '0.5rem' }}>
          <span className="highlight">{project?.category || 'Project Workspace'}</span>
          {project?.deadline && (
            <>
              <span>•</span>
              <span>Due: {new Date(Number(project.deadline)).toLocaleDateString() === 'Invalid Date' ? project.deadline : new Date(Number(project.deadline)).toLocaleDateString()}</span>
            </>
          )}
          {projectStatus && (
            <>
              <span>•</span>
              <span className={`highlight ${projectStatus === 'SUBMITTED' ? 'blue' : 'green'}`}>{projectStatus}</span>
            </>
          )}
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{project?.title || 'Team Project'}</h1>
      </header>

      <div className="kanban-sub-header">
        <div className="kanban-action-bar">
          <button className="btn-filter" onClick={() => alert('Search filters placeholder')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filter
          </button>
          
          <div className="avatar-stack" style={{ cursor: 'pointer' }} onClick={onCollaboratorsClick}>
            <img className="avatar-stack-img" src={getDynamicAvatar(team?.teamName || 'Team')} alt="Team" />
            <span className="avatar-stack-badge">Team</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.5rem', borderRadius: '10px', fontSize: '0.85rem' }} onClick={onAddTaskClick}>
            + Add Task
          </button>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '0.6rem 1.5rem', borderRadius: '10px', fontSize: '0.85rem', backgroundColor: '#10b981' }} 
            onClick={() => setShowSubmitModal(true)}
            disabled={projectStatus === 'SUBMITTED'}
          >
            {projectStatus === 'SUBMITTED' ? '✓ Final Submitted' : 'Submit Final'}
          </button>
        </div>
      </div>

      <div className="kanban-columns-container">
        <div className="kanban-column">
          <div className="kanban-column-header">
            <div className="kanban-column-title-row">
              <span className="kanban-col-bullet grey"></span>
              <h3 className="kanban-column-title">To Do</h3>
            </div>
            <span className="kanban-column-badge">{kanbanTasks.filter(t => t.column === 'TODO').length}</span>
          </div>

          {kanbanTasks.filter(t => t.column === 'TODO').map(task => (
            <div key={task.id} className="kanban-task-card">
              <span className={`kanban-tag ${task.tag === 'RESEARCH' ? 'pink' : task.tag === 'DESIGN' ? 'orange' : task.tag === 'DEVELOPMENT' ? 'blue' : 'grey'}`}>{task.tag}</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 className="kanban-task-title" style={{ flex: 1, paddingRight: '8px' }}>{task.title}</h4>
                {currentUser && (currentUser.id === task.creatorId || currentUser.id === team?.leader?.id) && (
                  <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const newTitle = prompt('New Title:', task.title);
                        if (!newTitle) return;
                        const newDesc = prompt('New Description:', task.desc);
                        if (!newDesc) return;
                        onUpdateTask(task.id, { title: newTitle, description: newDesc });
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                      title="Edit Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTask(task.id);
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                      title="Delete Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                )}
              </div>
              <p className="kanban-task-desc">{task.desc}</p>
              
              <div className="kanban-task-footer">
                <div className="kanban-task-meta">
                  {task.attachments && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                      {task.attachments}
                    </span>
                  )}
                  {task.comments && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                      {task.comments}
                    </span>
                  )}
                  {task.subtasks && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                      {task.subtasks}
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#8b5cf6' }} onClick={() => onMoveTask(task.id, 'PROGRESS')} title="Start Task">➔</button>
                  {task.assignee ? (
                    <img className="kanban-task-user-avatar" src={task.assignee.avatar} alt={task.assignee.name} />
                  ) : (
                    <button className="btn-kanban-add-member" onClick={() => alert('Assigned task to yourself!')}>+</button>
                  )}
                </div>
              </div>
            </div>
          ))}

          <button className="btn-add-task-dashed" onClick={onAddTaskClick}>+ Add Task</button>
        </div>

        <div className="kanban-column">
          <div className="kanban-column-header">
            <div className="kanban-column-title-row">
              <span className="kanban-col-bullet blue"></span>
              <h3 className="kanban-column-title">In Progress</h3>
            </div>
            <span className="kanban-column-badge">{kanbanTasks.filter(t => t.column === 'PROGRESS').length}</span>
          </div>

          {kanbanTasks.filter(t => t.column === 'PROGRESS').map(task => (
            <div key={task.id} className={`kanban-task-card ${task.recentlyUpdated ? 'alert-highlight' : ''}`}>
              {task.recentlyUpdated && (
                <div className="kanban-task-update-popover">
                  <span className="popover-icon">⚡</span>
                  <span>Sara updated this - Just now</span>
                </div>
              )}
              <span className={`kanban-tag ${task.tag === 'RESEARCH' ? 'pink' : task.tag === 'DESIGN' ? 'orange' : task.tag === 'DEVELOPMENT' ? 'blue' : 'grey'}`}>{task.tag}</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 className="kanban-task-title" style={{ flex: 1, paddingRight: '8px' }}>{task.title}</h4>
                {currentUser && (currentUser.id === task.creatorId || currentUser.id === team?.leader?.id) && (
                  <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const newTitle = prompt('New Title:', task.title);
                        if (!newTitle) return;
                        const newDesc = prompt('New Description:', task.desc);
                        if (!newDesc) return;
                        onUpdateTask(task.id, { title: newTitle, description: newDesc });
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                      title="Edit Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTask(task.id);
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                      title="Delete Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                )}
              </div>
              <p className="kanban-task-desc">{task.desc}</p>
              
              <div className="kanban-task-footer">
                <div className="kanban-task-meta">
                  {task.attachments && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                      {task.attachments}
                    </span>
                  )}
                  {task.comments && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                      {task.comments}
                    </span>
                  )}
                  {task.subtasks && (
                    <span className="kanban-meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                      {task.subtasks}
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#10b981' }} onClick={() => onMoveTask(task.id, 'DONE')} title="Complete Task">✔</button>
                  {task.assignees ? (
                    <div className="avatar-stack">
                      {task.assignees.map((ass, i) => (
                        <img key={i} className="avatar-stack-img" style={{ width: '22px', height: '22px', border: '1px solid #ffffff' }} src={ass.avatar} alt="" />
                      ))}
                    </div>
                  ) : task.assignee ? (
                    <img className="kanban-task-user-avatar" src={task.assignee.avatar} alt="" />
                  ) : (
                    <button className="btn-kanban-add-member">+</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="kanban-column">
          <div className="kanban-column-header">
            <div className="kanban-column-title-row">
              <span className="kanban-col-bullet green"></span>
              <h3 className="kanban-column-title">Done</h3>
            </div>
            <span className="kanban-column-badge">{kanbanTasks.filter(t => t.column === 'DONE').length}</span>
          </div>

          {kanbanTasks.filter(t => t.column === 'DONE').map(task => (
            <div key={task.id} className="kanban-task-card" style={{ opacity: 0.85 }}>
              <span className={`kanban-tag ${task.tag === 'RESEARCH' ? 'pink' : task.tag === 'DESIGN' ? 'orange' : task.tag === 'DEVELOPMENT' ? 'blue' : 'grey'}`}>{task.tag}</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 className="kanban-task-title" style={{ flex: 1, paddingRight: '8px', textDecoration: 'line-through' }}>{task.title}</h4>
                {currentUser && (currentUser.id === task.creatorId || currentUser.id === team?.leader?.id) && (
                  <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const newTitle = prompt('New Title:', task.title);
                        if (!newTitle) return;
                        const newDesc = prompt('New Description:', task.desc);
                        if (!newDesc) return;
                        onUpdateTask(task.id, { title: newTitle, description: newDesc });
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                      title="Edit Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTask(task.id);
                      }}
                      style={{ padding: '2px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                      title="Delete Task"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                )}
              </div>
              <p className="kanban-task-desc">{task.desc}</p>
              
              <div className="kanban-task-footer">
                <div className="kanban-completed-row">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>{task.completedDate || 'Completed Just Now'}</span>
                </div>
                
                <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#9ca3af' }} onClick={() => onMoveTask(task.id, 'PROGRESS')} title="Restore Task">⟲</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showSubmitModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2>Submit Final Project</h2>
              <button className="btn-close" onClick={() => setShowSubmitModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmit}>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                You are about to submit the final deliverables for this project. This will notify all team members and lock further submissions.
              </p>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Project Link / Repository</label>
                <input 
                  type="url" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="https://github.com/..."
                  value={submissionLink}
                  onChange={(e) => setSubmissionLink(e.target.value)}
                  required 
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', borderRadius: '10px', backgroundColor: '#10b981' }}>
                Confirm Final Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
