import React from 'react';

function EditProfileView({ 
  currentUser, 
  profileName, 
  setProfileName, 
  profileHeadline, 
  setProfileHeadline, 
  profileAbout, 
  setProfileAbout, 
  profileSkills, 
  newSkill, 
  setNewSkill, 
  onAddSkill, 
  onRemoveSkill, 
  onSaveChanges, 
  onCancel 
}) {
  return (
    <div className="animate-fade-in">
      <header className="content-header">
        <h1>Edit Profile</h1>
        <p>Manage your personal information and portfolio settings.</p>
      </header>

      <div className="profile-layout-grid">
        {/* Tab options left */}
        <div className="profile-tabs">
          <button className="profile-tab-btn active">Public Profile</button>
          <button className="profile-tab-btn" onClick={() => alert('Account Settings placeholder')}>Account Settings</button>
          <button className="profile-tab-btn" onClick={() => alert('Notification settings')}>Notification Preferences</button>
        </div>

        {/* Form profile right */}
        <div>
          <section className="card">
            <h2 className="card-title">Profile Information</h2>

            <div className="profile-info-row">
              <div className="avatar-upload-wrapper">
                <img 
                  src={currentUser && currentUser.email === 'alex@stanford.edu' ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150" : "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150"} 
                  className="avatar-image" 
                  alt="Profile" 
                />
              </div>

              <div className="profile-form-fields">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '1rem' }} 
                    value={profileName} 
                    onChange={(e) => setProfileName(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Professional Headline</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '1rem' }} 
                    value={profileHeadline} 
                    onChange={(e) => setProfileHeadline(e.target.value)} 
                  />
                </div>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '2rem', marginBottom: 0 }}>
              <label className="form-label">About Me</label>
              <textarea 
                className="form-input" 
                style={{ paddingLeft: '1rem', minHeight: '100px', resize: 'vertical', paddingTop: '0.75rem' }} 
                value={profileAbout} 
                onChange={(e) => setProfileAbout(e.target.value)} 
                maxLength="300"
              />
              <span className="char-counter">{profileAbout.length} / 300</span>
            </div>
          </section>

          {/* Card: Skills */}
          <section className="card">
            <h2 className="card-title">Skills & Expertise</h2>
            
            <div className="skills-container">
              {profileSkills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                  <button type="button" onClick={() => onRemoveSkill(skill)} aria-label="Remove skill">&times;</button>
                </span>
              ))}

              <div className="skill-input-wrapper">
                <input 
                  type="text" 
                  className="skill-input" 
                  placeholder="Add skill..." 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={onAddSkill}
                />
                <button type="button" className="skill-add-btn" onClick={onAddSkill}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
              </div>
            </div>
          </section>

          {/* Form Buttons */}
          <div className="form-actions-footer">
            <button className="btn-flat" onClick={onCancel}>Cancel</button>
            <button className="btn-pill-submit" onClick={onSaveChanges}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfileView;
