import React from 'react';

function InboxView({ 
  inboxSearch, 
  setInboxSearch, 
  activeChatId, 
  setActiveChatId, 
  collabRequestAccepted, 
  setCollabRequestAccepted, 
  messages, 
  inboxMessageInput, 
  setInboxMessageInput, 
  onSendMessage, 
  onProfileRedirect 
}) {
  return (
    <div className="animate-fade-in inbox-full-layout">
      {/* Left Inbox Pane */}
      <div className="inbox-list-pane">
        <div className="inbox-list-header">
          <h2>Inbox</h2>
          <button className="icon-action-btn" onClick={() => alert('Compose new message placeholder.')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </button>
        </div>

        <div className="inbox-list-search">
          <div className="search-input-wrapper" style={{ width: '100%' }}>
            <span className="search-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search messages..." 
              value={inboxSearch}
              onChange={(e) => setInboxSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="inbox-chats-scroll">
          {/* Chat Item 1: Sarah Chen */}
          <div 
            className={`inbox-chat-item ${activeChatId === 'sarah-chen' ? 'active' : ''}`}
            onClick={() => setActiveChatId('sarah-chen')}
          >
            <div className="inbox-chat-item-avatar-wrapper">
              <img className="inbox-chat-item-avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" alt="" />
              <span className="inbox-chat-item-status purple"></span>
            </div>
            <div className="inbox-chat-item-content">
              <div className="inbox-chat-item-meta">
                <span className="inbox-chat-item-name">Sarah Chen</span>
                <span className="inbox-chat-item-time">10:42 AM</span>
              </div>
              <div className="inbox-chat-item-subject">Collaboration Request: UI Project</div>
              <div className="inbox-chat-item-preview">Hi Alex! I'd love to collaborate on the u...</div>
            </div>
          </div>

          {/* Chat Item 2: Marcus Doe */}
          <div 
            className={`inbox-chat-item ${activeChatId === 'marcus-doe' ? 'active' : ''}`}
            onClick={() => {
              setActiveChatId('marcus-doe');
              alert('Loaded archive conversation with Marcus Doe.');
            }}
          >
            <div className="inbox-chat-item-avatar-wrapper">
              <img className="inbox-chat-item-avatar" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60" alt="" />
            </div>
            <div className="inbox-chat-item-content">
              <div className="inbox-chat-item-meta">
                <span className="inbox-chat-item-name">Marcus Doe</span>
                <span className="inbox-chat-item-time">Yesterday</span>
              </div>
              <div className="inbox-chat-item-preview">Thanks for the feedback on the wirefr...</div>
            </div>
          </div>

          {/* Chat Item 3: Jamie Doe */}
          <div 
            className={`inbox-chat-item ${activeChatId === 'jamie-doe' ? 'active' : ''}`}
            onClick={() => {
              setActiveChatId('jamie-doe');
              alert('Loaded archive conversation with Jamie Doe.');
            }}
          >
            <div className="inbox-chat-item-avatar-wrapper">
              <div className="inbox-chat-item-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0f2fe', color: '#0369a1', fontWeight: 'bold' }}>JD</div>
            </div>
            <div className="inbox-chat-item-content">
              <div className="inbox-chat-item-meta">
                <span className="inbox-chat-item-name">Jamie Doe</span>
                <span className="inbox-chat-item-time">Tue</span>
              </div>
              <div className="inbox-chat-item-preview">Can we reschedule our meeting for ne...</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Chat Details Pane */}
      <div className="inbox-chat-detail-pane">
        {activeChatId === 'sarah-chen' ? (
          <>
            <div className="inbox-chat-detail-header">
              <div className="chat-header-user">
                <img className="chat-header-avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" alt="" />
                <div>
                  <h4 className="chat-header-name">Sarah Chen</h4>
                  <a href="#profile" className="chat-header-link" onClick={onProfileRedirect}>View Profile</a>
                </div>
              </div>
              
              <button className="icon-action-btn">•••</button>
            </div>

            <div className="chat-detail-scroll">
              {/* Collaboration Request box */}
              <div className="collab-request-box">
                <div className="collab-request-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div className="collab-request-info">
                  <h4 className="collab-request-title">Collaboration Request</h4>
                  <p className="collab-request-desc">Sarah wants to collaborate on "Advanced UI Patterns"</p>
                </div>
                
                <div className="collab-request-actions">
                  {collabRequestAccepted ? (
                    <span style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      ✓ Accepted
                    </span>
                  ) : (
                    <>
                      <button className="btn-decline" onClick={() => alert('Request declined.')}>Decline</button>
                      <button className="btn-accept" onClick={() => {
                        setCollabRequestAccepted(true);
                        alert('Collaboration Accepted! Event published to team-service and registered on RabbitMQ.');
                      }}>
                        Accept
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="chat-date-separator">
                <span className="chat-date-text">Today</span>
              </div>

              {messages.map(msg => (
                <div key={msg.id} className={`chat-bubble-row ${msg.isSent ? 'sent' : 'received'}`}>
                  {!msg.isSent && <img className="chat-bubble-avatar" src={msg.avatar} alt="" />}
                  <div className="chat-bubble-content-col">
                    <p className="chat-bubble-text">{msg.text}</p>
                    <span className="chat-bubble-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <form className="chat-detail-input-bar" onSubmit={onSendMessage}>
              <button type="button" className="icon-action-btn" style={{ fontSize: '1.25rem' }}>+</button>
              <div className="chat-input-wrapper">
                <input 
                  type="text" 
                  className="chat-input-field" 
                  placeholder="Type a message..." 
                  value={inboxMessageInput}
                  onChange={(e) => setInboxMessageInput(e.target.value)}
                />
                <button type="submit" className="btn-chat-send">➔</button>
              </div>
            </form>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>
            <p>Select a message thread from the sidebar to start collaborating.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default InboxView;
