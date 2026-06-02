import { useState, useEffect } from 'react';
import * as api from './services/api';

function App() {
  // Navigation & Auth States
  const [currentView, setCurrentView] = useState('AUTH_SIGNIN'); // 'AUTH_SIGNIN', 'AUTH_SIGNUP', 'DASHBOARD', 'COLLABORATORS', 'EDIT_PROFILE', 'PUBLIC_PROFILE'
  const [currentUser, setCurrentUser] = useState(null);
  
  // Lists & Syncing
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form Inputs (Auth)
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpUni, setSignUpUni] = useState('');

  // Form Inputs (Profile Editing - Matching Screen 1)
  const [profileName, setProfileName] = useState('');
  const [profileHeadline, setProfileHeadline] = useState('Design Student');
  const [profileAbout, setProfileAbout] = useState('Passionate about creating human-centric digital experiences at the intersection of AI and design.');
  const [profileSkills, setProfileSkills] = useState(['UI/UX Design', 'Figma', 'React']);
  const [newSkill, setNewSkill] = useState('');

  // Form Inputs (New Project Modal)
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('');
  const [newProjectDeadline, setNewProjectDeadline] = useState('');

  // Load all necessary data from subgraphs on load
  const loadData = async () => {
    setLoading(true);
    try {
      const allUsers = await api.getUsers();
      setUsers(allUsers || []);

      const allProjects = await api.getProjects();
      setProjects(allProjects || []);

      const allTeams = await api.getTeams();
      setTeams(allTeams || []);
    } catch (err) {
      console.error('Failed to load gateway data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Mock sign-in logic based on actual registered users
  const handleSignIn = (e) => {
    e.preventDefault();
    if (!authEmail) return;

    setError(null);
    setLoading(true);

    // 1. Check if user exists in the registered users list from DB
    const foundUser = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase());

    if (foundUser) {
      setCurrentUser(foundUser);
      // Populate profile inputs
      setProfileName(foundUser.name);
      setProfileSkills(foundUser.skills || ['UI/UX Design', 'Figma', 'React']);
      setCurrentView('PUBLIC_PROFILE');
    } else if (authEmail.toLowerCase() === 'alex@stanford.edu') {
      // 2. Default mock profile (Alex Johnson) if they use the placeholder
      const mockAlex = {
        id: 'mock-alex-uuid',
        name: 'Alex Johnson',
        email: 'alex@stanford.edu',
        university: 'Stanford University',
        skills: ['UI/UX Design', 'Figma', 'React', 'Python', 'Typography', 'User Research']
      };
      setCurrentUser(mockAlex);
      setProfileName(mockAlex.name);
      setProfileSkills(mockAlex.skills);
      setCurrentView('PUBLIC_PROFILE');
    } else {
      // 3. Fallback error
      setError('User not found. Please Sign Up first or use placeholder email: alex@stanford.edu');
    }
    setLoading(false);
  };

  // Sign Up logic connecting to the actual GraphQL registerUser Mutation
  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!signUpName || !signUpEmail || !signUpUni) return;

    setError(null);
    setLoading(true);

    try {
      const newUser = await api.registerUser({
        name: signUpName,
        email: signUpEmail,
        university: signUpUni,
        major: 'Computer Science', // default mock major
        batch: '2025'
      });

      alert(`Account created successfully! Welcome ${newUser.name}.`);
      
      // Update local state lists
      await loadData();
      
      // Auto Sign In
      setCurrentUser(newUser);
      setProfileName(newUser.name);
      setProfileSkills(['UI/UX Design', 'Figma', 'React']);
      
      // Switch view
      setCurrentView('PUBLIC_PROFILE');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Save profile changes (Screen 1 Save Changes)
  const handleSaveChanges = async () => {
    if (!profileName) return;
    setLoading(true);
    try {
      // Update on database via mutation
      const updatedUser = await api.registerUser({
        name: profileName,
        email: currentUser.email,
        university: currentUser.university,
        major: 'Product Design', // Mock updated
        batch: '2025'
      });

      // Synchronize in database
      const updatedProfile = {
        ...currentUser,
        name: profileName,
        skills: profileSkills
      };
      setCurrentUser(updatedProfile);
      await loadData();
      alert('Changes saved successfully!');
      setCurrentView('PUBLIC_PROFILE');
    } catch (err) {
      alert(`Failed to save profile: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle adding skill tag
  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (newSkill.trim() && !profileSkills.includes(newSkill.trim())) {
        setProfileSkills([...profileSkills, newSkill.trim()]);
        setNewSkill('');
      }
    }
  };

  // Handle removing skill tag
  const handleRemoveSkill = (skillToRemove) => {
    setProfileSkills(profileSkills.filter(s => s !== skillToRemove));
  };

  // Create Project mutation via Gateway
  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectTitle || !newProjectDesc) return;

    setLoading(true);
    try {
      await api.createProject({
        title: newProjectTitle,
        description: newProjectDesc,
        category: newProjectCategory || 'Hackathon',
        deadline: newProjectDeadline || '2026-12-31'
      });
      alert('New project created successfully!');
      setShowProjectModal(false);
      
      // Reset inputs
      setNewProjectTitle('');
      setNewProjectDesc('');
      setNewProjectCategory('');
      setNewProjectDeadline('');
      
      // Refresh list
      await loadData();
    } catch (err) {
      alert(`Failed to create project: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Render Sign In Screen (Screen 2)
  if (currentView === 'AUTH_SIGNIN') {
    return (
      <div className="auth-wrapper">
        <div className="auth-sidebar">
          <div className="auth-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            Project Canvas
          </div>
          <div className="auth-sidebar-content">
            <h2>Spark brilliant ideas, together.</h2>
            <p>The premier workspace for academic collaboration and high-end creative synthesis.</p>
          </div>
          <div className="auth-sidebar-footer">
            <div className="auth-dots">
              <div className="auth-dot active"></div>
              <div className="auth-dot"></div>
              <div className="auth-dot"></div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-header">
            <h1>Welcome Back</h1>
            <p>Enter your details to access your workspace.</p>
          </div>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSignIn}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="name@university.edu"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ margin: 0 }}>Password</label>
                <a href="#forgot" className="form-link">Forgot Password?</a>
              </div>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••" 
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                />
                <button type="button" className="input-toggle">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0Z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '2rem' }}>
              Sign In 
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </form>

          <div className="divider">Or sign in with</div>

          <div className="social-buttons">
            <button className="btn-social" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Mock loaded: Press Sign In to continue.'); }}>
              <span style={{ fontWeight: 'bold', color: '#ea4335' }}>G</span> Google
            </button>
            <button className="btn-social" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Mock loaded: Press Sign In to continue.'); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              GitHub
            </button>
          </div>

          <div className="auth-footer">
            Don't have an account? <a href="#signup" className="form-link" onClick={() => setCurrentView('AUTH_SIGNUP')}>Create one</a>
          </div>
        </div>
      </div>
    );
  }

  // Render Sign Up Screen (Screen 3)
  if (currentView === 'AUTH_SIGNUP') {
    return (
      <div className="auth-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: '2rem' }}>
        <div className="auth-card" style={{ display: 'flex', width: '1000px', height: '620px', borderRadius: '32px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: 'var(--shadow-lg)' }}>
          <div className="auth-sidebar" style={{ padding: '2.5rem', flex: 0.9 }}>
            <div className="auth-brand" style={{ fontSize: '1.4rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              Project Canvas
            </div>
            
            <div className="auth-sidebar-content" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem' }}>"Collaboration is the spark that turns individual ideas into academic breakthroughs."</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
                <div style={{ display: 'flex', marginLeft: '0.25rem' }}>
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6' }} alt="" />
                  <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6', marginLeft: '-8px' }} alt="" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #8B5CF6', marginLeft: '-8px' }} alt="" />
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.95 }}>Join 10,000+ researchers</span>
              </div>
            </div>
            <div className="auth-dots">
              <div className="auth-dot"></div>
              <div className="auth-dot active"></div>
              <div className="auth-dot"></div>
            </div>
          </div>

          <div className="auth-form-container" style={{ padding: '3.5rem', flex: 1.1, maxWidth: '100%' }}>
            <div className="auth-header" style={{ marginBottom: '1.75rem' }}>
              <h1 style={{ fontSize: '1.85rem' }}>Create your Account</h1>
              <p style={{ fontSize: '0.9rem' }}>Start collaborating with peers and organizing your research today.</p>
            </div>

            {error && <div className="alert-error" style={{ padding: '0.6rem 0.8rem', marginBottom: '0.75rem' }}>{error}</div>}

            <form onSubmit={handleSignUp}>
              <div className="form-group" style={{ marginBottom: '0.9rem' }}>
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </span>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Jane Doe"
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '0.9rem' }}>
                <label className="form-label">University Email</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                  </span>
                  <input 
                    type="email" 
                    className="form-input" 
                    placeholder="jane.doe@university.edu"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '0.9rem' }}>
                <label className="form-label">University Name</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                  </span>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Stanford University"
                    value={signUpUni}
                    onChange={(e) => setSignUpUni(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="checkbox-wrapper" style={{ margin: '0.75rem 0 1.25rem 0' }}>
                <input type="checkbox" className="checkbox-input" required id="agree" />
                <label htmlFor="agree" className="checkbox-label" style={{ fontSize: '0.8rem' }}>I agree to the <a href="#terms" className="form-link">Terms of Service</a> and <a href="#privacy" className="form-link">Privacy Policy</a></label>
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '0.75rem' }}>
                Create Account
              </button>
            </form>

            <div className="auth-footer" style={{ marginTop: '1rem' }}>
              Already have an account? <a href="#signin" className="form-link" onClick={() => setCurrentView('AUTH_SIGNIN')}>Sign in</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Application Layout Wrapper (Screen 1 & 4 with Sidebar)
  return (
    <div className="workspace-wrapper">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-circle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </div>
          <div className="logo-info">
            <h3>Project Canvas</h3>
            <p>Collaborative Space</p>
          </div>
        </div>

        <button className="btn-sidebar-action" onClick={() => setShowProjectModal(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          New Project
        </button>

        <nav className="sidebar-nav">
          <button className={`sidebar-link ${currentView === 'DASHBOARD' ? 'active' : ''}`} onClick={() => setCurrentView('DASHBOARD')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
            Dashboard
          </button>
          
          <button className={`sidebar-link ${currentView === 'COLLABORATORS' ? 'active' : ''}`} onClick={() => setCurrentView('COLLABORATORS')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Collaborators
          </button>
          
          <button className={`sidebar-link ${currentView === 'INBOX' ? 'active' : ''}`} onClick={() => setCurrentView('INBOX')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="M2 17a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4H2Z"/></svg>
            Inbox
          </button>

          <button className={`sidebar-link ${currentView === 'EDIT_PROFILE' || currentView === 'PUBLIC_PROFILE' ? 'active' : ''}`} onClick={() => setCurrentView('PUBLIC_PROFILE')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
            Profiles
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Help
          </button>
          <button className="sidebar-link" onClick={() => { setCurrentUser(null); setCurrentView('AUTH_SIGNIN'); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Container Content */}
      <main className="main-content">
        
        {/* ========================================================
           VIEW: PUBLIC PORTFOLIO / PROFILE (Screen 4)
           ======================================================== */}
        {currentView === 'PUBLIC_PROFILE' && (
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
              
              <button className="btn-primary" style={{ marginTop: '2rem', padding: '0.6rem' }} onClick={() => setCurrentView('EDIT_PROFILE')}>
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
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><code/></svg>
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
        )}

        {/* ========================================================
           VIEW: EDIT PROFILE CARD SUBVIEW (Screen 1)
           ======================================================== */}
        {currentView === 'EDIT_PROFILE' && (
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
                        <button type="button" onClick={() => handleRemoveSkill(skill)} aria-label="Remove skill">&times;</button>
                      </span>
                    ))}

                    <div className="skill-input-wrapper">
                      <input 
                        type="text" 
                        className="skill-input" 
                        placeholder="Add skill..." 
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={handleAddSkill}
                      />
                      <button type="button" className="skill-add-btn" onClick={handleAddSkill}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </button>
                    </div>
                  </div>
                </section>

                {/* Form Buttons */}
                <div className="form-actions-footer">
                  <button className="btn-flat" onClick={() => setCurrentView('PUBLIC_PROFILE')}>Cancel</button>
                  <button className="btn-pill-submit" onClick={handleSaveChanges}>Save Changes</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
           VIEW: DASHBOARD (List of created projects & stats)
           ======================================================== */}
        {currentView === 'DASHBOARD' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <h1>Dashboard Overview</h1>
              <p>Review projects, submissions, and matchmaking stats across PairUp.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
              <div className="card" style={{ padding: '1.5rem', marginBottom: 0 }}>
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Projects</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginTop: '0.5rem' }}>{projects.length}</div>
              </div>
              <div className="card" style={{ padding: '1.5rem', marginBottom: 0 }}>
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Members</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '0.5rem' }}>{users.length}</div>
              </div>
              <div className="card" style={{ padding: '1.5rem', marginBottom: 0 }}>
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Teams Connected</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginTop: '0.5rem' }}>{teams.length}</div>
              </div>
            </div>

            <section className="card">
              <h2 className="card-title">Initiated Projects & Competitions</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {projects.map((proj) => (
                  <div key={proj.id} style={{ padding: '1.25rem', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', color: '#111827', marginBottom: '0.25rem' }}>{proj.title}</h3>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{proj.description}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {proj.category && <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '4px', fontWeight: 600 }}>{proj.category}</span>}
                        {proj.deadline && <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', backgroundColor: '#fef3c7', color: '#b45309', borderRadius: '4px', fontWeight: 600 }}>Deadline: {proj.deadline}</span>}
                      </div>
                    </div>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.35rem 0.85rem', 
                      borderRadius: '9999px', 
                      fontWeight: 700,
                      backgroundColor: proj.status === 'SUBMITTED' ? '#d1fae5' : '#eff6ff',
                      color: proj.status === 'SUBMITTED' ? '#065f46' : '#1d4ed8'
                    }}>
                      {proj.status || 'OPEN'}
                    </span>
                  </div>
                ))}
                {projects.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No projects initiated yet. Click "New Project" to start one!</p>}
              </div>
            </section>
          </div>
        )}

        {/* ========================================================
           VIEW: COLLABORATORS (Lists all users in system)
           ======================================================== */}
        {currentView === 'COLLABORATORS' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <h1>Academic Directory</h1>
              <p>Explore skills, portfolios, and connect with academic researchers globally.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {users.map((u) => (
                <div key={u.id} className="card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: 0 }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#e5e7eb', overflow: 'hidden', flexShrink: 0 }}>
                    <img 
                      src={u.email === 'alex@stanford.edu' ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100" : "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100"} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      alt="" 
                    />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#111827' }}>{u.name}</h3>
                    <p style={{ margin: '0.2rem 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{u.university} {u.major ? `| ${u.major}` : ''}</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{u.email}</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
                      {(u.skills || []).map((s, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', backgroundColor: '#f3f4f6', borderRadius: '4px', color: '#4f46e5', fontWeight: 600 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              {users.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No registered students in network yet.</p>}
            </div>
          </div>
        )}

        {/* ========================================================
           VIEW: INBOX (Mock inbox logs for EAI events)
           ======================================================== */}
        {currentView === 'INBOX' && (
          <div className="animate-fade-in">
            <header className="content-header">
              <h1>System Inbox</h1>
              <p>Listen and process event integrations dispatched over RabbitMQ topics.</p>
            </header>

            <section className="card">
              <h2 className="card-title">Simulated RabbitMQ Notification Queue</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ padding: '1.25rem', borderLeft: '4px solid #10b981', backgroundColor: '#f0fdf4', borderRadius: '0 8px 8px 0' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#065f46' }}>📨  [PROJECT SUBMITTED EVENT CONSUMED]</strong>
                  <span style={{ fontSize: '0.8rem', color: '#047857' }}>Topic: `project.submitted` | Target: `team-members@university.edu`</span>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: '#1f2937' }}>Subject: PairUp: Proyek Cyber Defense Pro Berhasil Dikirim (Final Submit)!</p>
                </div>

                <div style={{ padding: '1.25rem', borderLeft: '4px solid #8b5cf6', backgroundColor: '#f5f3ff', borderRadius: '0 8px 8px 0' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#4c1d95' }}>📨  [TEAM CREATED EVENT CONSUMED]</strong>
                  <span style={{ fontSize: '0.8rem', color: '#6d28d9' }}>Topic: `team.created` | Target: `user-leader-7c68753d@university.edu`</span>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: '#1f2937' }}>Subject: PairUp: Tim MIT Hackers Berhasil Dibuat!</p>
                </div>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
                  These events were captured and logged by your passive <strong>Notification Service</strong> consumer daemon.
                </p>
              </div>
            </section>
          </div>
        )}

      </main>

      {/* ========================================================
         MODAL: NEW PROJECT CREATION
         ======================================================== */}
      {showProjectModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2>Initiate New Project</h2>
              <button className="btn-close" onClick={() => setShowProjectModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Project Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. Stanford Autonomous Rover"
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Description</label>
                <textarea 
                  className="form-input" 
                  style={{ paddingLeft: '1rem', minHeight: '80px', paddingTop: '0.5rem' }} 
                  placeholder="Describe your research project objectives..."
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Category / Competition</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. NASA Rover Challenge"
                  value={newProjectCategory}
                  onChange={(e) => setNewProjectCategory(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Submission Deadline</label>
                <input 
                  type="date" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  value={newProjectDeadline}
                  onChange={(e) => setNewProjectDeadline(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', borderRadius: '10px' }}>
                Initiate Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
