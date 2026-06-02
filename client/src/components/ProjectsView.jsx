import React from 'react';

function ProjectsView({ kanbanTasks, onMoveTask, onAddTaskClick, onCollaboratorsClick }) {
  return (
    <div className="animate-fade-in">
      <header className="content-header" style={{ marginBottom: '1rem' }}>
        <div className="project-meta-info" style={{ marginBottom: '0.5rem' }}>
          <span className="highlight">Q4 Sprint</span>
          <span>•</span>
          <span>Due in 14 days</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>UX Re-architecture</h1>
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
            <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" alt="" />
            <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" alt="" />
            <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60" alt="" />
            <span className="avatar-stack-badge">+3</span>
          </div>
        </div>
        
        <button className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.5rem', borderRadius: '10px', fontSize: '0.85rem' }} onClick={onAddTaskClick}>
          + Add Custom Task
        </button>
      </div>

      <div className="kanban-columns-container">
        {/* Column 1: To Do */}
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
              <h4 className="kanban-task-title">{task.title}</h4>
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

        {/* Column 2: In Progress */}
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
              <h4 className="kanban-task-title">{task.title}</h4>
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
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-7.6-4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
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

        {/* Column 3: Done */}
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
              <h4 className="kanban-task-title" style={{ textDecoration: 'line-through' }}>{task.title}</h4>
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
    </div>
  );
}

export default ProjectsView;
