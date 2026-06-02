import { useState, useEffect } from 'react';
import * as api from './services/api';

// Import Modular Components (Best Practice)
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import CollaboratorsView from './components/CollaboratorsView';
import MatchmakingView from './components/MatchmakingView';
import InboxView from './components/InboxView';
import PublicProfileView from './components/PublicProfileView';
import EditProfileView from './components/EditProfileView';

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
      <Sidebar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentUser={currentUser}
        profileHeadline={profileHeadline}
        onLogout={() => { setCurrentUser(null); setCurrentView('AUTH_SIGNIN'); }}
        onCreateProjectClick={() => setShowProjectModal(true)}
      />

      {/* Main Container Content */}
      <main className="main-content">
        
        {/* Global Premium Header component */}
        <Header 
          currentView={currentView}
          searchValue={currentView === 'COLLABORATORS' ? collabSearch : currentView === 'MATCHMAKING' ? matchmakeSearch : ''}
          onSearchChange={(val) => {
            if (currentView === 'COLLABORATORS') setCollabSearch(val);
            else if (currentView === 'MATCHMAKING') setMatchmakeSearch(val);
          }}
          onProfileClick={() => setCurrentView('PUBLIC_PROFILE')}
        />

        {/* ========================================================
           VIEW: DASHBOARD (Active Sprints - Screen 1 Mockup)
           ======================================================== */}
        {currentView === 'DASHBOARD' && (
          <DashboardView 
            sprintFilter={sprintFilter}
            setSprintFilter={setSprintFilter}
            onViewProjectsClick={() => setCurrentView('PROJECTS')}
          />
        )}

        {/* ========================================================
           VIEW: PROJECTS (Kanban Workspace Board - Screen 5 Mockup)
           ======================================================== */}
        {currentView === 'PROJECTS' && (
          <ProjectsView 
            kanbanTasks={kanbanTasks}
            onMoveTask={moveTask}
            onAddTaskClick={() => setShowAddTaskModal(true)}
            onCollaboratorsClick={() => setCurrentView('COLLABORATORS')}
          />
        )}

        {/* ========================================================
           VIEW: COLLABORATORS (Student Portfolios Directory - Screen 2 Mockup)
           ======================================================== */}
        {currentView === 'COLLABORATORS' && (
          <CollaboratorsView 
            collaboratorsData={collaboratorsData}
            collabSearch={collabSearch}
            collabFilter={collabFilter}
            setCollabFilter={setCollabFilter}
            collabAvailableOnly={collabAvailableOnly}
            setCollabAvailableOnly={setCollabAvailableOnly}
            onFindMatchClick={() => setCurrentView('MATCHMAKING')}
            onInboxRedirect={() => setCurrentView('INBOX')}
          />
        )}

        {/* ========================================================
           VIEW: MATCHMAKING (Find Teammates - Screen 4 Mockup)
           ======================================================== */}
        {currentView === 'MATCHMAKING' && (
          <MatchmakingView 
            teammatesRecommendations={teammatesRecommendations}
            matchmakeSearch={matchmakeSearch}
          />
        )}

        {/* ========================================================
           VIEW: INBOX (Collaboration Request & Live Chat - Screen 3 Mockup)
           ======================================================== */}
        {currentView === 'INBOX' && (
          <InboxView 
            inboxSearch={inboxSearch}
            setInboxSearch={setInboxSearch}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
            collabRequestAccepted={collabRequestAccepted}
            setCollabRequestAccepted={setCollabRequestAccepted}
            messages={messages}
            inboxMessageInput={inboxMessageInput}
            setInboxMessageInput={setInboxMessageInput}
            onSendMessage={handleSendChatMessage}
            onProfileRedirect={() => setCurrentView('PUBLIC_PROFILE')}
          />
        )}

        {/* ========================================================
           VIEW: PUBLIC PORTFOLIO / PROFILE (Screen 4)
           ======================================================== */}
        {currentView === 'PUBLIC_PROFILE' && (
          <PublicProfileView 
            currentUser={currentUser}
            profileHeadline={profileHeadline}
            profileAbout={profileAbout}
            profileSkills={profileSkills}
            onEditProfileClick={() => setCurrentView('EDIT_PROFILE')}
          />
        )}

        {/* ========================================================
           VIEW: EDIT PROFILE CARD SUBVIEW (Screen 1)
           ======================================================== */}
        {currentView === 'EDIT_PROFILE' && (
          <EditProfileView 
            currentUser={currentUser}
            profileName={profileName}
            setProfileName={setProfileName}
            profileHeadline={profileHeadline}
            setProfileHeadline={setProfileHeadline}
            profileAbout={profileAbout}
            setProfileAbout={setProfileAbout}
            profileSkills={profileSkills}
            newSkill={newSkill}
            setNewSkill={setNewSkill}
            onAddSkill={handleAddSkill}
            onRemoveSkill={handleRemoveSkill}
            onSaveChanges={handleSaveChanges}
            onCancel={() => setCurrentView('PUBLIC_PROFILE')}
          />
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
