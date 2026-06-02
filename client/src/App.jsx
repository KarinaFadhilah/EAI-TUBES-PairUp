import { useState, useEffect } from 'react';
import * as api from './services/api';

function App() {
  // Navigation & Auth States
  const [currentView, setCurrentView] = useState('AUTH_SIGNIN'); // 'AUTH_SIGNIN', 'AUTH_SIGNUP', 'DASHBOARD', 'PROJECTS', 'COLLABORATORS', 'MATCHMAKING', 'INBOX', 'PUBLIC_PROFILE', 'EDIT_PROFILE'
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
  const [profileSkills, setProfileSkills] = useState(['UI/UX Design', 'Figma', 'React', 'TypeScript', 'Typography']);
  const [newSkill, setNewSkill] = useState('');

  // Form Inputs (New Project Modal)
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('');
  const [newProjectDeadline, setNewProjectDeadline] = useState('');

  // Search & Filters State
  const [sprintFilter, setSprintFilter] = useState('COMPETITIONS'); // 'ALL', 'COMPETITIONS', 'INTERNAL'
  const [collabSearch, setCollabSearch] = useState('');
  const [collabFilter, setCollabFilter] = useState('All Disciplines');
  const [collabAvailableOnly, setCollabAvailableOnly] = useState(true);
  const [matchmakeSearch, setMatchmakeSearch] = useState('');

  // Inbox & Messaging State (Screen 3)
  const [inboxSearch, setInboxSearch] = useState('');
  const [activeChatId, setActiveChatId] = useState('sarah-chen');
  const [collabRequestAccepted, setCollabRequestAccepted] = useState(false);
  const [inboxMessageInput, setInboxMessageInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'sarah-chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60',
      text: 'Hi Alex! I noticed your work on the recent typography project. Your approach to whitespace is exactly what I\'m looking for in my next case study.',
      time: '10:42 AM',
      date: 'Today',
      isSent: false
    },
    {
      id: 'm2',
      sender: 'sarah-chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60',
      text: 'I\'ve sent over a collaboration request. Let me know if you\'d be open to chatting about it this week!',
      time: '10:42 AM',
      date: 'Today',
      isSent: false
    },
    {
      id: 'm3',
      sender: 'alex',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60',
      text: 'Hey Sarah, thanks for reaching out! I\'ve been following your interactive prototypes too.',
      time: '10:44 AM',
      date: 'Today',
      isSent: true
    },
    {
      id: 'm4',
      sender: 'alex',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60',
      text: 'I\'ll review the request details and get back to you by this afternoon.',
      time: 'Just now',
      date: 'Today',
      isSent: true
    }
  ]);

  // Project Kanban State (Screen 5)
  const [kanbanTasks, setKanbanTasks] = useState([
    {
      id: 't1',
      column: 'TODO',
      tag: 'RESEARCH',
      title: 'Analyze user interview transcripts for pain points',
      desc: 'Review the 15 user interviews from last week and extract core visual and structural needs.',
      comments: 2,
      attachments: 3,
      assignee: {
        name: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&h=60'
      }
    },
    {
      id: 't2',
      column: 'TODO',
      tag: 'DESIGN',
      title: 'Draft initial wireframes for dashboard',
      desc: 'Focus on the new widget layout requested by the client for the collaborative workspace.',
      subtasks: '0/4',
      assignee: null
    },
    {
      id: 't3',
      column: 'PROGRESS',
      tag: 'DEVELOPMENT',
      title: 'Implement responsive grid for main gallery',
      desc: 'Ensure it gracefully degrades on mobile and utilizes the new CSS container queries.',
      subtasks: '3/4',
      assignees: [
        { name: 'Sara Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60' },
        { name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60' }
      ],
      recentlyUpdated: true
    },
    {
      id: 't4',
      column: 'PROGRESS',
      tag: 'COPYWRITING',
      title: 'Revise hero section messaging',
      desc: 'Current copy feels too corporate. Needs to sound student-centric and energetic.',
      comments: 5,
      assignee: {
        name: 'Alex Johnson',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60'
      }
    },
    {
      id: 't5',
      column: 'DONE',
      tag: 'INFRASTRUCTURE',
      title: 'Setup CI/CD pipeline staging',
      desc: 'Automating builds with GitHub Actions and deploying to development staging clusters.',
      completedDate: 'Completed Oct 12'
    }
  ]);

  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTaskTaskTitle, setNewTaskTaskTitle] = useState('');
  const [newTaskTaskDesc, setNewTaskTaskDesc] = useState('');
  const [newTaskTaskTag, setNewTaskTaskTag] = useState('DESIGN');

  // Directory Members List (Screen 2 Mockup)
  const collaboratorsData = [
    {
      id: 'alex-chen',
      name: 'Alex Chen',
      title: 'Senior Frontend Engineer',
      school: 'Stanford University',
      skills: ['React', 'TypeScript', '+3'],
      projectsCount: 12,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100',
      status: 'green',
      discipline: 'Engineering'
    },
    {
      id: 'sarah-jenkins',
      name: 'Sarah Jenkins',
      title: 'Product Designer',
      school: 'Rhode Island School of Design',
      skills: ['UI/UX', 'Figma', 'Prototyping'],
      projectsCount: 8,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100',
      status: 'green',
      discipline: 'Design'
    },
    {
      id: 'david-kim',
      name: 'David Kim',
      title: 'Data Scientist',
      school: 'MIT',
      skills: ['Python', 'Machine Learning'],
      projectsCount: 15,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100',
      status: 'orange',
      discipline: 'Data Science'
    },
    {
      id: 'maya-patel',
      name: 'Maya Patel',
      title: 'Business Strategist',
      school: 'Harvard Business School',
      skills: ['Strategy', 'Go-To-Market'],
      projectsCount: 8,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100',
      status: 'green',
      discipline: 'Business'
    },
    {
      id: 'liam-oconnor',
      name: 'Liam O\'Connor',
      title: '3D Motion Artist',
      school: 'Savannah College of Art',
      skills: ['Blender', 'Cinema4D', 'Unity'],
      projectsCount: 10,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100',
      status: 'green',
      discipline: 'Design'
    },
    {
      id: 'zoe-martinez',
      name: 'Zoe Martinez',
      title: 'Full-Stack Engineer',
      school: 'UC Berkeley',
      skills: ['Node.js', 'PostgreSQL', 'AWS'],
      projectsCount: 14,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100',
      status: 'grey',
      discipline: 'Engineering'
    }
  ];

  // Teammates Recommendations (Screen 4 Matchmaking)
  const teammatesRecommendations = [
    {
      name: 'Elena Rostova',
      school: 'Stanford University • Computer Science, Senior',
      quote: '"Passionate about building inclusive digital experiences and high-performance web systems."',
      skills: ['React', 'Node.js', 'System Design', 'TypeScript', 'AWS'],
      projects: 12,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100',
      active: true
    },
    {
      name: 'Marcus Chen',
      school: 'UC Berkeley • Interaction Design, Junior',
      quote: '"I love crafting intuitive interfaces that bridge the gap between humans and technology."',
      skills: ['Figma', 'Prototyping', 'CSS', 'UX Research', 'Motion'],
      projects: 8,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100',
      active: false
    },
    {
      name: 'Aisha Patel',
      school: 'MIT • Data Science, Grad Student',
      quote: '"Turning complex data sets into actionable insights and beautiful visualizations."',
      skills: ['Python', 'Machine Learning', 'Data Viz', 'PyTorch', 'SQL'],
      projects: 15,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100',
      active: true
    }
  ];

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

  // Mock sign-in logic based on actual registered users or fallback
  const handleSignIn = (e) => {
    e.preventDefault();
    if (!authEmail) return;

    setError(null);
    setLoading(true);

    const foundUser = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase());

    if (foundUser) {
      setCurrentUser(foundUser);
      setProfileName(foundUser.name);
      setProfileSkills(foundUser.skills || ['UI/UX Design', 'Figma', 'React', 'TypeScript']);
      setCurrentView('DASHBOARD');
    } else if (authEmail.toLowerCase() === 'alex@stanford.edu') {
      const mockAlex = {
        id: 'mock-alex-uuid',
        name: 'Alex Johnson',
        email: 'alex@stanford.edu',
        university: 'Stanford University',
        skills: ['UI/UX Design', 'Figma', 'React', 'TypeScript', 'Typography']
      };
      setCurrentUser(mockAlex);
      setProfileName(mockAlex.name);
      setProfileSkills(mockAlex.skills);
      setCurrentView('DASHBOARD');
    } else {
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
        major: 'Computer Science',
        batch: '2026'
      });

      alert(`Account created successfully! Welcome ${newUser.name}.`);
      
      await loadData();
      
      setCurrentUser(newUser);
      setProfileName(newUser.name);
      setProfileSkills(['UI/UX Design', 'Figma', 'React', 'TypeScript']);
      setCurrentView('DASHBOARD');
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
      await api.registerUser({
        name: profileName,
        email: currentUser.email,
        university: currentUser.university,
        major: 'Product Design',
        batch: '2025'
      });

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

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (newSkill.trim() && !profileSkills.includes(newSkill.trim())) {
        setProfileSkills([...profileSkills, newSkill.trim()]);
        setNewSkill('');
      }
    }
  };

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
      
      setNewProjectTitle('');
      setNewProjectDesc('');
      setNewProjectCategory('');
      setNewProjectDeadline('');
      
      await loadData();
      setCurrentView('DASHBOARD');
    } catch (err) {
      alert(`Failed to create project: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Chat message submission
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!inboxMessageInput.trim()) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'alex',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60',
      text: inboxMessageInput,
      time: 'Just now',
      date: 'Today',
      isSent: true
    };

    setMessages([...messages, newMsg]);
    setInboxMessageInput('');

    // Simulate auto response from Sarah Chen
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: `msg-reply-${Date.now()}`,
          sender: 'sarah-chen',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60',
          text: 'Sounds great! I will keep an eye out for our meeting. Let\'s make this project amazing!',
          time: 'Just now',
          date: 'Today',
          isSent: false
        }
      ]);
    }, 1500);
  };

  // Kanban task creation
  const handleAddKanbanTask = (e) => {
    e.preventDefault();
    if (!newTaskTaskTitle.trim()) return;

    const newTask = {
      id: `task-${Date.now()}`,
      column: 'TODO',
      tag: newTaskTaskTag,
      title: newTaskTaskTitle,
      desc: newTaskTaskDesc || 'No description provided.',
      comments: 0,
      attachments: 0,
      assignee: null
    };

    setKanbanTasks([...kanbanTasks, newTask]);
    setNewTaskTaskTitle('');
    setNewTaskTaskDesc('');
    setShowAddTaskModal(false);
  };

  // Move Kanban task column
  const moveTask = (taskId, targetColumn) => {
    setKanbanTasks(kanbanTasks.map(t => t.id === taskId ? { ...t, column: targetColumn } : t));
  };

  // Render Sign In Screen (Screen 2 Mockup Theme)
  if (currentView === 'AUTH_SIGNIN') {
    return (
      <div className="auth-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: '2rem' }}>
        <div className="auth-card" style={{ display: 'flex', width: '1000px', height: '620px', borderRadius: '32px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: 'var(--shadow-lg)' }}>
          <div className="auth-sidebar" style={{ padding: '2.5rem', flex: 0.9 }}>
            <div className="auth-brand" style={{ fontSize: '1.4rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              Project Canvas
            </div>
            
            <div className="auth-sidebar-content" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem' }}>"Spark brilliant ideas, together."</h2>
              <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: '1.5' }}>The premier workspace for academic collaboration and high-end creative synthesis.</p>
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
              <div className="auth-dot active"></div>
              <div className="auth-dot"></div>
              <div className="auth-dot"></div>
            </div>
          </div>

          <div className="auth-form-container" style={{ padding: '3.5rem', flex: 1.1, maxWidth: '100%' }}>
            <div className="auth-header" style={{ marginBottom: '1.75rem' }}>
              <h1 style={{ fontSize: '1.85rem' }}>Welcome Back</h1>
              <p style={{ fontSize: '0.9rem' }}>Enter your credentials to access your collaborative studio.</p>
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
                    placeholder="e.g. alex@stanford.edu"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </span>
                  <input 
                    type="password" 
                    className="form-input" 
                    placeholder="••••••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', borderRadius: '10px' }} disabled={loading}>
                {loading ? 'Entering Workspace...' : 'Sign In'}
              </button>
            </form>

            <div className="divider">or continue with</div>

            <div className="social-buttons" style={{ marginBottom: '1.5rem' }}>
              <button className="btn-social" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Demo Account Mock Loaded! Click Sign In.'); }}>
                <span style={{ fontWeight: 'bold', color: '#ea4335' }}>G</span> Google
              </button>
              <button className="btn-social" onClick={() => { setAuthEmail('alex@stanford.edu'); alert('Demo Account Mock Loaded! Click Sign In.'); }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                GitHub
              </button>
            </div>

            <div className="auth-footer">
              Don't have an account? <a href="#signup" className="form-link" onClick={() => setCurrentView('AUTH_SIGNUP')}>Create one</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Sign Up Screen (Screen 3 Mockup Theme)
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

          <div className="auth-form-container" style={{ padding: '3.5rem', flex: 1.1, maxWidth: '100%', overflowY: 'auto' }}>
            <div className="auth-header" style={{ marginBottom: '1.75rem' }}>
              <h1 style={{ fontSize: '1.85rem' }}>Create your Account</h1>
              <p style={{ fontSize: '0.9rem' }}>Start collaborating with peers and organizing your research today.</p>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSignUp}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. Alex Johnson"
                  value={signUpName}
                  onChange={(e) => setSignUpName(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Campus Email</label>
                <input 
                  type="email" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. alex@stanford.edu"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">University / Institution</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. Stanford University"
                  value={signUpUni}
                  onChange={(e) => setSignUpUni(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input 
                  type="password" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="At least 8 characters"
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', borderRadius: '10px' }} disabled={loading}>
                {loading ? 'Initializing Profile...' : 'Create Account'}
              </button>
            </form>

            <div className="auth-footer" style={{ marginTop: '1.5rem' }}>
              Already have an account? <a href="#signin" className="form-link" onClick={() => setCurrentView('AUTH_SIGNIN')}>Sign In</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Application Layout Wrapper with Sidebar (Screens 1, 3, 4, 5, etc.)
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
            <p>Collaborative Studio</p>
          </div>
        </div>

        <button className="btn-sidebar-action" onClick={() => setShowProjectModal(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Create Project
        </button>

        <nav className="sidebar-nav">
          <button className={`sidebar-link ${currentView === 'DASHBOARD' ? 'active' : ''}`} onClick={() => setCurrentView('DASHBOARD')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
            Dashboard
          </button>
          
          <button className={`sidebar-link ${currentView === 'PROJECTS' ? 'active' : ''}`} onClick={() => setCurrentView('PROJECTS')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
            Projects
          </button>
          
          <button className={`sidebar-link ${currentView === 'COLLABORATORS' || currentView === 'MATCHMAKING' ? 'active' : ''}`} onClick={() => setCurrentView('COLLABORATORS')}>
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

        {/* Sidebar Footer User Badge (Screen 3 Inspired) */}
        <div className="sidebar-user-footer">
          <img 
            className="sidebar-user-avatar" 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" 
            alt="Alex Johnson" 
            style={{ cursor: 'pointer' }}
            onClick={() => setCurrentView('PUBLIC_PROFILE')}
          />
          <div className="sidebar-user-info" style={{ cursor: 'pointer' }} onClick={() => setCurrentView('PUBLIC_PROFILE')}>
            <h4>{currentUser ? currentUser.name : 'Alex Johnson'}</h4>
            <p>{profileHeadline}</p>
          </div>
          <button 
            onClick={() => { setCurrentUser(null); setCurrentView('AUTH_SIGNIN'); }} 
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
            title="Logout"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </aside>

      {/* Main Container Content */}
      <main className="main-content">
        
        {/* Global Premium Header component */}
        <header className="global-header">
          <div className="search-input-wrapper">
            <span className="search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search across canvas..." 
              value={currentView === 'COLLABORATORS' ? collabSearch : currentView === 'MATCHMAKING' ? matchmakeSearch : ''} 
              onChange={(e) => {
                if (currentView === 'COLLABORATORS') setCollabSearch(e.target.value);
                else if (currentView === 'MATCHMAKING') setMatchmakeSearch(e.target.value);
              }}
            />
          </div>
          
          <div className="header-actions">
            <button className="icon-action-btn" style={{ fontWeight: 600, fontSize: '0.85rem' }}>EXPLORE</button>
            <button className="icon-action-btn" style={{ fontWeight: 600, fontSize: '0.85rem' }}>RESOURCES</button>
            <button className="icon-action-btn" onClick={() => alert('Zero unread notifications.')}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            </button>
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" 
              style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', cursor: 'pointer', border: '2px solid #8B5CF6' }} 
              alt="User profile"
              onClick={() => setCurrentView('PUBLIC_PROFILE')}
            />
          </div>
        </header>

        {/* ========================================================
           VIEW: DASHBOARD (Active Sprints - Screen 1 Mockup)
           ======================================================== */}
        {currentView === 'DASHBOARD' && (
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
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="sprint-card-footer" style={{ marginTop: '2rem' }}>
                    <button className="btn-primary" style={{ width: 'auto', padding: '0.85rem 2rem', borderRadius: '14px', fontSize: '0.95rem' }} onClick={() => setCurrentView('PROJECTS')}>
                      View Project Portal
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
           VIEW: PROJECTS (Kanban Workspace Board - Screen 5 Mockup)
           ======================================================== */}
        {currentView === 'PROJECTS' && (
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
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
                  Filter
                </button>
                
                <div className="avatar-stack" style={{ cursor: 'pointer' }} onClick={() => setCurrentView('COLLABORATORS')}>
                  <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60" alt="" />
                  <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&h=60" alt="" />
                  <img className="avatar-stack-img" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60" alt="" />
                  <span className="avatar-stack-badge">+3</span>
                </div>
              </div>
              
              <button className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.5rem', borderRadius: '10px', fontSize: '0.85rem' }} onClick={() => setShowAddTaskModal(true)}>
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
                        <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#8b5cf6' }} onClick={() => moveTask(task.id, 'PROGRESS')} title="Start Task">➔</button>
                        {task.assignee ? (
                          <img className="kanban-task-user-avatar" src={task.assignee.avatar} alt={task.assignee.name} />
                        ) : (
                          <button className="btn-kanban-add-member" onClick={() => alert('Assigned task to yourself!')}>+</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <button className="btn-add-task-dashed" onClick={() => setShowAddTaskModal(true)}>+ Add Task</button>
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
                        <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#10b981' }} onClick={() => moveTask(task.id, 'DONE')} title="Complete Task">✔</button>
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
                      
                      <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#9ca3af' }} onClick={() => moveTask(task.id, 'PROGRESS')} title="Restore Task">⟲</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
           VIEW: COLLABORATORS (Student Portfolios Directory - Screen 2 Mockup)
           ======================================================== */}
        {currentView === 'COLLABORATORS' && (
          <div className="animate-fade-in">
            <header className="content-header" style={{ marginBottom: '1.5rem' }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Collaborators</h1>
              <p>Discover and connect with talented peers across disciplines. Build your dream team for the next big project.</p>
            </header>

            {/* Filter Row with Tabs */}
            <div className="collab-filter-row">
              <div className="pills-group" style={{ backgroundColor: 'transparent' }}>
                {['All Disciplines', 'Design', 'Engineering', 'Data Science', 'Business'].map(tab => (
                  <button 
                    key={tab} 
                    className={`pill-filter-btn ${collabFilter === tab ? 'active' : ''}`} 
                    style={{ borderRadius: '12px' }}
                    onClick={() => setCollabFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button 
                  className={`available-select-wrapper`} 
                  onClick={() => setCollabAvailableOnly(!collabAvailableOnly)}
                  style={{ border: collabAvailableOnly ? '1px solid #10b981' : '1px solid var(--border-color)' }}
                >
                  <span className={`dot-indicator ${collabAvailableOnly ? 'green' : 'grey'}`}></span>
                  Available Now
                </button>

                <button 
                  className="btn-primary" 
                  style={{ width: 'auto', padding: '0.5rem 1.25rem', borderRadius: '12px', fontSize: '0.85rem' }} 
                  onClick={() => setCurrentView('MATCHMAKING')}
                >
                  ⚡ Find Match
                </button>
              </div>
            </div>

            <div className="collab-directory-grid">
              {collaboratorsData
                .filter(c => {
                  const matchesSearch = c.name.toLowerCase().includes(collabSearch.toLowerCase()) || 
                                      c.title.toLowerCase().includes(collabSearch.toLowerCase()) || 
                                      c.skills.some(s => s.toLowerCase().includes(collabSearch.toLowerCase()));
                  const matchesDiscipline = collabFilter === 'All Disciplines' || c.discipline === collabFilter;
                  const matchesAvailability = !collabAvailableOnly || c.status === 'green';
                  return matchesSearch && matchesDiscipline && matchesAvailability;
                })
                .map(collab => (
                  <div key={collab.id} className="collab-profile-card">
                    <button className="bookmark-btn" onClick={() => alert(`${collab.name} saved to bookmarks!`)}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                    </button>

                    <div className="collab-card-avatar-wrapper">
                      <img className="collab-card-avatar" src={collab.avatar} alt={collab.name} />
                      <span className={`collab-card-status-dot ${collab.status === 'green' ? 'green' : collab.status === 'orange' ? 'orange' : 'grey'}`}></span>
                    </div>

                    <h3 className="collab-card-name">{collab.name}</h3>
                    <p className="collab-card-title">{collab.title}</p>
                    
                    <div className="collab-card-school">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                      {collab.school}
                    </div>

                    <div className="collab-card-tags">
                      {collab.skills.map((skill, i) => (
                        <span key={i} className={`collab-card-tag ${i === 0 ? 'purple' : i === 1 ? 'pink' : 'grey'}`}>{skill}</span>
                      ))}
                    </div>

                    <div className="collab-card-footer">
                      <span className="collab-card-projects">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                        {collab.projectsCount} Projects
                      </span>

                      <button className="btn-accept" style={{ padding: '0.4rem 1rem', borderRadius: '8px', fontSize: '0.75rem' }} onClick={() => setCurrentView('INBOX')}>
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ========================================================
           VIEW: MATCHMAKING (Find Teammates - Screen 4 Mockup)
           ======================================================== */}
        {currentView === 'MATCHMAKING' && (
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
        )}

        {/* ========================================================
           VIEW: INBOX (Collaboration Request & Live Chat - Screen 3 Mockup)
           ======================================================== */}
        {currentView === 'INBOX' && (
          <div className="animate-fade-in inbox-full-layout">
            {/* Left Inbox Pane */}
            <div className="inbox-list-pane">
              <div className="inbox-list-header">
                <h2>Inbox</h2>
                <button className="icon-action-btn" onClick={() => alert('Compose new message placeholder.')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                </button>
              </div>

              <div className="inbox-list-search">
                <div className="search-input-wrapper" style={{ width: '100%' }}>
                  <span className="search-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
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
                        <a href="#profile" className="chat-header-link" onClick={() => setCurrentView('PUBLIC_PROFILE')}>View Profile</a>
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

                  <form className="chat-detail-input-bar" onSubmit={handleSendChatMessage}>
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
        )}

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
                  placeholder="e.g. Project Aura"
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
                  placeholder="e.g. Global Challenge"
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

      {/* ========================================================
         MODAL: ADD TASK (Kanban Workspace)
         ======================================================== */}
      {showAddTaskModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2>Add Kanban Task</h2>
              <button className="btn-close" onClick={() => setShowAddTaskModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleAddKanbanTask}>
              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Task Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }} 
                  placeholder="e.g. Refactor API calls"
                  value={newTaskTaskTitle}
                  onChange={(e) => setNewTaskTaskTitle(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Description</label>
                <textarea 
                  className="form-input" 
                  style={{ paddingLeft: '1rem', minHeight: '80px', paddingTop: '0.5rem' }} 
                  placeholder="Details of the task..."
                  value={newTaskTaskDesc}
                  onChange={(e) => setNewTaskTaskDesc(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ paddingLeft: 0 }}>Tag</label>
                <select 
                  className="form-input" 
                  style={{ paddingLeft: '1rem', height: '44px' }}
                  value={newTaskTaskTag}
                  onChange={(e) => setNewTaskTaskTag(e.target.value)}
                >
                  <option value="RESEARCH">Research</option>
                  <option value="DESIGN">Design</option>
                  <option value="DEVELOPMENT">Development</option>
                  <option value="COPYWRITING">Copywriting</option>
                  <option value="INFRASTRUCTURE">Infrastructure</option>
                </select>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', borderRadius: '10px' }}>
                Add Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
