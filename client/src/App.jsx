import { useState, useEffect } from 'react';
import * as api from './services/api';

// Import Modular Layout Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Import Modular Page Containers (Industry Standard & Best Practice)
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ExploreProjects from './pages/ExploreProjects';
import ProjectDetail from './pages/ProjectDetail';
import Teams from './pages/Teams';
import Collaborators from './pages/Collaborators';
import Matchmaking from './pages/Matchmaking';
import PublicProfile from './pages/PublicProfile';
import EditProfile from './pages/EditProfile';

function App() {
  // ==========================================
  // NAVIGATION & AUTH STATES
  // ==========================================
  const [currentView, setCurrentView] = useState('AUTH_SIGNIN');
  const [currentUser, setCurrentUser] = useState(null);

  // ==========================================
  // DATA FROM API (replaces hardcoded data)
  // ==========================================
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ==========================================
  // AUTH FORM INPUTS
  // ==========================================
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpUni, setSignUpUni] = useState('');

  // ==========================================
  // PROFILE EDITING
  // ==========================================
  const [profileName, setProfileName] = useState('');
  const [profileHeadline, setProfileHeadline] = useState('Design Student');
  const [profileAbout, setProfileAbout] = useState('Passionate about creating human-centric digital experiences at the intersection of AI and design.');
  const [profileSkills, setProfileSkills] = useState(['UI/UX Design', 'Figma', 'React', 'TypeScript', 'Typography']);
  const [newSkill, setNewSkill] = useState('');

  // ==========================================
  // PROJECT CREATION MODAL
  // ==========================================
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('');
  const [newProjectDeadline, setNewProjectDeadline] = useState('');
  const [newProjectSkills, setNewProjectSkills] = useState('');

  // ==========================================
  // SEARCH & FILTERS
  // ==========================================
  const [sprintFilter, setSprintFilter] = useState('ALL');
  const [collabSearch, setCollabSearch] = useState('');
  const [collabFilter, setCollabFilter] = useState('All Disciplines');
  const [collabAvailableOnly, setCollabAvailableOnly] = useState(false);
  const [matchmakeSearch, setMatchmakeSearch] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState('All');
  const [teamsSearch, setTeamsSearch] = useState('');

  // ==========================================
  // KANBAN TASKS — initialized empty, loaded from API
  // ==========================================
  const [kanbanTasks, setKanbanTasks] = useState([]);
  const [activeTeamId, setActiveTeamId] = useState(null);

  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTaskTaskTitle, setNewTaskTaskTitle] = useState('');
  const [newTaskTaskDesc, setNewTaskTaskDesc] = useState('');
  const [newTaskTaskTag, setNewTaskTaskTag] = useState('DESIGN');

  // ==========================================
  // PROJECT DETAIL & PROFILE STATE
  // ==========================================
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewingUserId, setViewingUserId] = useState(null);
  const [applications, setApplications] = useState([]);

  // ==========================================
  // DERIVED DATA — Collaborators from API users (replaces hardcoded)
  // ==========================================
  const getDynamicAvatar = (name) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`;

  // Transform API users into collaborators format
  const collaboratorsData = users
    .filter(u => currentUser && u.id !== currentUser.id)
    .map((user, idx) => ({
      id: user.id,
      name: user.name,
      title: user.headline || user.major || 'Student',
      school: user.university,
      skills: (user.skills && user.skills.length > 0) ? user.skills.slice(0, 3) : ['General'],
      projectsCount: user.skills ? user.skills.length : 1, // Using skills length as a proxy for projects to remove Math.random()
      avatar: getDynamicAvatar(user.name),
      status: ['green', 'green', 'orange', 'grey'][idx % 4],
      discipline: user.major || 'Engineering'
    }));

  // Transform API users into matchmaking recommendations
  const teammatesRecommendations = users
    .filter(u => currentUser && u.id !== currentUser.id)
    .map((user, idx) => ({
      id: user.id,
      name: user.name,
      school: `${user.university} • ${user.major || 'Undeclared'}, ${user.batch || 'N/A'}`,
      quote: user.about || `"Excited to collaborate on innovative projects and learn from peers."`,
      skills: (user.skills && user.skills.length > 0) ? user.skills : ['General'],
      projects: user.skills ? user.skills.length : 1,
      avatar: getDynamicAvatar(user.name),
      active: idx % 2 === 0
    }));

  // ==========================================
  // DATA LOADING — Fetch from GraphQL Gateway
  // ==========================================
  const loadData = async () => {
    setLoading(true);
    try {
      const allUsers = await api.getUsers();
      setUsers(allUsers || []);

      const allProjects = await api.getProjects();
      setProjects(allProjects || []);

      const allTeams = await api.getTeams();
      setTeams(allTeams || []);

      // Load tasks from the first team if available
      if (allTeams && allTeams.length > 0) {
        if (!activeTeamId) {
          const myFirstTeam = allTeams.find(t =>
            t.leader?.id === currentUser?.id ||
            (t.members && t.members.some(m => m.id === currentUser?.id))
          );
          if (myFirstTeam) {
            setActiveTeamId(myFirstTeam.id);
          } else {
            setActiveTeamId(allTeams[0].id);
          }
        }

        try {
          const teamTasks = await api.getTasks(activeTeamId || allTeams[0].id);
          if (teamTasks && teamTasks.length > 0) {
            const mappedTasks = teamTasks.map(t => ({
              id: t.id,
              column: t.status === 'IN_PROGRESS' ? 'PROGRESS' : t.status,
              tag: 'DEVELOPMENT',
              title: t.title,
              desc: t.description || 'No description provided.',
              assignee: t.assignedMember ? { name: t.assignedMember.name, avatar: getDynamicAvatar(t.assignedMember.name) } : null
            }));
            setKanbanTasks(mappedTasks);
          } else {
            setKanbanTasks([]);
          }
        } catch (err) {
          console.log('No tasks loaded from API:', err.message);
        }
      }

      if (currentUser && currentUser.id) {
        try {
          const userApps = await api.getApplications(currentUser.id);
          setApplications(userApps || []);
        } catch (e) {
          console.error("Failed to load applications", e);
        }
      }

    } catch (err) {
      console.error('Failed to load gateway data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (currentUser && currentUser.id) {
      const pollData = async () => {
        try {
          const [userApps, newTeams] = await Promise.all([
            api.getApplications(currentUser.id),
            api.getTeams()
          ]);
          setApplications(userApps || []);
          setTeams(newTeams || []);
        } catch (e) {
          console.error("Failed to poll data", e);
        }
      };

      // Fetch apps immediately
      pollData();

      // Poll apps and teams every 5 seconds
      const intervalId = setInterval(pollData, 5000);
      return () => clearInterval(intervalId);
    }
  }, [currentUser]);

  // Ensure activeTeamId is always a team the user belongs to (if any)
  useEffect(() => {
    if (currentUser && teams.length > 0) {
      const myTeams = teams.filter(t =>
        t.leader?.id === currentUser.id ||
        (t.members && t.members.some(m => m.id === currentUser.id))
      );

      // If user has teams, and activeTeamId is either null or NOT one of their teams, switch to their first team
      if (myTeams.length > 0) {
        if (!activeTeamId || !myTeams.some(t => t.id === activeTeamId)) {
          setActiveTeamId(myTeams[0].id);
        }
      } else {
        // User has no teams, clear activeTeamId or leave it to prevent viewing others
        setActiveTeamId(null);
      }
    }
  }, [currentUser, teams, activeTeamId]);

  // ==========================================
  // AUTH HANDLERS
  // ==========================================
  const handleSignIn = (e) => {
    e.preventDefault();
    if (!authEmail) return;

    setError(null);
    setLoading(true);

    const foundUser = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase());

    if (foundUser) {
      setCurrentUser(foundUser);
      setProfileName(foundUser.name);
      setProfileHeadline(foundUser.headline || 'Design Student');
      setProfileAbout(foundUser.about || 'Passionate about creating human-centric digital experiences.');
      setProfileSkills(foundUser.skills || ['UI/UX Design', 'Figma', 'React', 'TypeScript']);
      setCurrentView('DASHBOARD');
    } else {
      setError('User not found. Please Sign Up first.');
    }
    setLoading(false);
  };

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
      setProfileSkills(newUser.skills || ['UI/UX Design', 'Figma', 'React', 'TypeScript']);
      setCurrentView('DASHBOARD');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PROFILE HANDLERS (now uses updateUser API)
  // ==========================================
  const handleSaveChanges = async () => {
    if (!profileName || !currentUser) return;
    setLoading(true);
    try {
      // Use the real updateUser mutation if user has a real ID
      if (currentUser.id) {
        const updated = await api.updateUser({
          id: currentUser.id,
          name: profileName,
          skills: profileSkills,
          headline: profileHeadline,
          about: profileAbout
        });
        setCurrentUser(updated);
      }

      await loadData();
      alert('Profile updated successfully via User Service!');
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

  // ==========================================
  // PROJECT HANDLERS (with requiredSkills)
  // ==========================================
  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectTitle || !newProjectDesc) return;

    setLoading(true);
    try {
      const skillsArray = newProjectSkills
        ? newProjectSkills.split(',').map(s => s.trim()).filter(s => s)
        : [];

      await api.createProject({
        title: newProjectTitle,
        description: newProjectDesc,
        requiredSkills: skillsArray,
        category: newProjectCategory || 'Hackathon',
        deadline: newProjectDeadline || '2026-12-31',
        requestorId: currentUser.id
      });
      alert('New project created successfully via Project Service!');
      setShowProjectModal(false);

      setNewProjectTitle('');
      setNewProjectDesc('');
      setNewProjectCategory('');
      setNewProjectDeadline('');
      setNewProjectSkills('');

      await loadData();
      setCurrentView('EXPLORE_PROJECTS');
    } catch (err) {
      alert(`Failed to create project: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProject = async (projectId, updates) => {
    try {
      await api.updateProject({ ...updates, projectId, requestorId: currentUser.id });
      alert('Project updated successfully!');
      await loadData();
    } catch (err) {
      alert(`Failed to update project: ${err.message}`);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.deleteProject({ projectId, requestorId: currentUser.id });
      alert('Project deleted successfully!');
      await loadData();
    } catch (err) {
      alert(`Failed to delete project: ${err.message}`);
    }
  };

  // ==========================================
  // TEAM HANDLERS (real API integration)
  // ==========================================
  const handleCreateTeam = async (teamName, projectId = null) => {
    if (!currentUser || !currentUser.id) {
      alert('Please sign in with a registered account to create a team.');
      return;
    }
    try {
      const newTeam = await api.createTeam({
        teamName,
        leaderId: currentUser.id,
        projectId
      });
      alert(`Team "${newTeam.teamName}" created successfully via Team Service! RabbitMQ event: team.created published.`);
      await loadData();
    } catch (err) {
      alert(`Failed to create team: ${err.message}`);
    }
  };

  const handleUpdateTeam = async (teamId, teamName) => {
    try {
      await api.updateTeam({ teamId, teamName, requestorId: currentUser.id });
      alert('Team updated successfully!');
      await loadData();
    } catch (err) {
      alert(`Failed to update team: ${err.message}`);
    }
  };

  const handleDeleteTeam = async (teamId) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;
    try {
      await api.deleteTeam({ teamId, requestorId: currentUser.id });
      alert('Team deleted successfully!');
      await loadData();
    } catch (err) {
      alert(`Failed to delete team: ${err.message}`);
    }
  };

  const handleApplyToJoin = async (teamId, message) => {
    if (!currentUser || !currentUser.id) {
      alert('Please sign in with a registered account to apply.');
      return;
    }
    try {
      await api.applyToJoin({
        teamId,
        userId: currentUser.id,
        message: message || 'I would love to join this team!'
      });
      alert('Application submitted successfully via Team Service! RabbitMQ event: team.application_submitted published.');
    } catch (err) {
      alert(`Failed to apply: ${err.message}`);
    }
  };

  const handleInviteMember = async (memberId) => {
    if (!activeTeamId && teams.length === 0) {
      alert('No team available. Create a team first!');
      return;
    }
    const teamId = activeTeamId || teams[0]?.id;
    try {
      await api.inviteMember({ teamId, memberId });
      alert(`Invitation sent successfully via Team Service! RabbitMQ event: team.invited published to notification-service.`);
      await loadData();
    } catch (err) {
      alert(`Failed to send invitation: ${err.message}`);
    }
  };

  const handleRespondToApplication = async (accepted) => {
    setCollabRequestAccepted(accepted);
    // In a real scenario, we'd have an applicationId from the API
    // For now, this demonstrates the flow
    alert(
      accepted
        ? 'Collaboration Accepted! In production, this calls respondToApplication(ACCEPTED) via Team Service → RabbitMQ event: team.application_resolved → Notification Service sends email.'
        : 'Collaboration Declined. respondToApplication(DECLINED) would be called via Team Service.'
    );
  };

  // // ==========================================
  // // KANBAN & WORKSPACE HANDLERS
  // // ==========================================
  // const handleFinalSubmit = async (submissionLink) => {
  //   if (!selectedProject) {
  //     alert('Simulating Final Submit: Link saved ' + submissionLink);
  //     return;
  //   }
  //   try {
  //     await api.submitFinalProject({
  //       projectId: selectedProject.id,
  //       submissionLink
  //     });
  //     alert('Final Project Submitted via Project Service! Notification Service has sent emails to all members.');
  //     await loadData();
  //   } catch (err) {
  //     alert(`Failed to submit final project: ${err.message}`);
  //   }
  // };

  // const handleUpdateTask = async (taskId, updates) => {
  //   try {
  //     await api.updateTask({ ...updates, taskId, requestorId: currentUser.id });
  //     alert('Task updated successfully!');
  //     // Update local state for fast UI response
  //     setKanbanTasks(prev => prev.map(t =>
  //       t.id === taskId ? { ...t, title: updates.title || t.title, desc: updates.description || t.desc } : t
  //     ));
  //   } catch (err) {
  //     alert(`Failed to update task: ${err.message}`);
  //   }
  // };

  // const handleDeleteTask = async (taskId) => {
  //   if (!window.confirm("Are you sure you want to delete this task?")) return;
  //   try {
  //     await api.deleteTask({ taskId, requestorId: currentUser.id });
  //     alert('Task deleted successfully!');
  //     setKanbanTasks(prev => prev.filter(t => t.id !== taskId));
  //   } catch (err) {
  //     alert(`Failed to delete task: ${err.message}`);
  //   }
  // };

  // const handleAddKanbanTask = async (e) => {
  //   e.preventDefault();
  //   if (!newTaskTaskTitle.trim()) return;

  //   // Create task locally first for instant UI feedback
  //   const newTask = {
  //     id: `task-${Date.now()}`,
  //     column: 'TODO',
  //     tag: newTaskTaskTag,
  //     title: newTaskTaskTitle,
  //     desc: newTaskTaskDesc || 'No description provided.',
  //     comments: 0,
  //     attachments: 0,
  //     assignee: null
  //   };

  //   setKanbanTasks([...kanbanTasks, newTask]);
  //   setNewTaskTaskTitle('');
  //   setNewTaskTaskDesc('');
  //   setShowAddTaskModal(false);

  //   // Also persist to API if we have a team
  //   if (activeTeamId) {
  //     try {
  //       const apiTask = await api.createTask({
  //         teamId: activeTeamId,
  //         title: newTask.title,
  //         description: newTask.desc,
  //         requestorId: currentUser.id
  //       });
  //       // Update the local task with the real API ID
  //       setKanbanTasks(prev => prev.map(t =>
  //         t.id === newTask.id ? { ...t, id: apiTask.id } : t
  //       ));
  //       console.log('Task persisted to Team Service. RabbitMQ event: task.created published.');
  //     } catch (err) {
  //       console.error('Failed to persist task to API:', err.message);
  //     }
  //   }
  // };

  // const moveTask = async (taskId, targetColumn) => {
  //   // Update UI immediately
  //   setKanbanTasks(kanbanTasks.map(t => t.id === taskId ? { ...t, column: targetColumn } : t));

  //   // Persist status change to API
  //   const statusMap = { 'TODO': 'TODO', 'PROGRESS': 'IN_PROGRESS', 'DONE': 'DONE' };
  //   try {
  //     await api.updateTaskStatus({
  //       taskId,
  //       status: statusMap[targetColumn]
  //     });
  //     console.log(`Task status updated to ${statusMap[targetColumn]} via Team Service. RabbitMQ event: task.updated published.`);
  //   } catch (err) {
  //     console.error('Failed to update task status in API:', err.message);
  //   }
  // };

  // ==========================================
  // CHAT HANDLER
  // ==========================================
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

    // Simulate auto response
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

  // ==========================================
  // ROUTING — AUTH SCREENS
  // ==========================================
  if (currentView === 'AUTH_SIGNIN') {
    return (
      <SignIn
        authEmail={authEmail}
        setAuthEmail={setAuthEmail}
        authPassword={authPassword}
        setAuthPassword={setAuthPassword}
        onSignIn={handleSignIn}
        onSignUpRedirect={() => setCurrentView('AUTH_SIGNUP')}
        error={error}
        loading={loading}
      />
    );
  }

  if (currentView === 'AUTH_SIGNUP') {
    return (
      <SignUp
        signUpName={signUpName}
        setSignUpName={setSignUpName}
        signUpEmail={signUpEmail}
        setSignUpEmail={setSignUpEmail}
        signUpUni={signUpUni}
        setSignUpUni={setSignUpUni}
        signUpPassword={signUpPassword}
        setSignUpPassword={setSignUpPassword}
        onSignUp={handleSignUp}
        onSignInRedirect={() => setCurrentView('AUTH_SIGNIN')}
        error={error}
        loading={loading}
      />
    );
  }

  // ==========================================
  // ROUTING — WORKSPACE LAYOUT
  // ==========================================
  return (
    <div className="workspace-wrapper">
      <Sidebar
        currentView={currentView}
        setCurrentView={(view) => {
          if (view === 'PUBLIC_PROFILE') setViewingUserId(currentUser?.id);
          setCurrentView(view);
        }}
        currentUser={currentUser}
        profileHeadline={profileHeadline}
        onLogout={() => { setCurrentUser(null); setCurrentView('AUTH_SIGNIN'); }}
        onCreateProjectClick={() => setShowProjectModal(true)}
      />

      <main className="main-content">
        <Header
          currentView={currentView}
          searchValue={
            currentView === 'COLLABORATORS' ? collabSearch :
            currentView === 'MATCHMAKING' ? matchmakeSearch :
            currentView === 'EXPLORE_PROJECTS' ? projectSearch :
            currentView === 'TEAMS' ? teamsSearch : ''
          }
          onSearchChange={(val) => {
            if (currentView === 'COLLABORATORS') setCollabSearch(val);
            else if (currentView === 'MATCHMAKING') setMatchmakeSearch(val);
            else if (currentView === 'EXPLORE_PROJECTS') setProjectSearch(val);
            else if (currentView === 'TEAMS') setTeamsSearch(val);
          }}
          onProfileClick={() => {
             setViewingUserId(currentUser?.id);
             setCurrentView('PUBLIC_PROFILE');
          }}
          applications={applications}
          onRespondToApplication={async (applicationId, accept) => {
            try {
              await api.respondToApplication({
                applicationId,
                status: accept ? 'ACCEPTED' : 'DECLINED'
              });
              alert(accept ? 'Application accepted!' : 'Application declined.');
              await loadData();
            } catch (e) {
              alert('Error: ' + e.message);
            }
          }}
        />

        {/* DASHBOARD */}
        {currentView === 'DASHBOARD' && (
          <Dashboard
            sprintFilter={sprintFilter}
            setSprintFilter={setSprintFilter}
            onViewProjectsClick={() => setCurrentView('EXPLORE_PROJECTS')}
            projects={projects}
          />
        )}

        {/* EXPLORE PROJECTS (NEW — Browse all projects from API) */}
        {currentView === 'EXPLORE_PROJECTS' && (
          <ExploreProjects
            projects={projects}
            projectSearch={projectSearch}
            setProjectSearch={setProjectSearch}
            projectCategoryFilter={projectCategoryFilter}
            setProjectCategoryFilter={setProjectCategoryFilter}
            onProjectClick={(project) => {
              setSelectedProject(project);
              setCurrentView('PROJECT_DETAIL');
            }}
            onCreateProjectClick={() => setShowProjectModal(true)}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            users={users}
            currentUser={currentUser}
          />
        )}

        {/* PROJECT DETAIL (NEW — Detail + Apply/Create Team) */}
        {currentView === 'PROJECT_DETAIL' && (
          <ProjectDetail
            project={selectedProject}
            currentUser={currentUser}
            teams={teams}
            onBack={() => setCurrentView('EXPLORE_PROJECTS')}
            onApplyToJoin={handleApplyToJoin}
            onCreateTeam={handleCreateTeam}
          />
        )}

        {/* EXPLORE TEAMS */}
        {currentView === 'TEAMS' && (
          <Teams
            teams={teams}
            projects={projects}
            search={teamsSearch}
            setSearch={setTeamsSearch}
            onTeamClick={(team) => {
              // If we had a team detail page, we'd navigate there. For now, alert or just switch to workspace if it's our team.
              if (team.leader?.id === currentUser?.id || (team.members && team.members.some(m => m.id === currentUser?.id))) {
                setActiveTeamId(team.id);
                setCurrentView('PROJECTS');
              } else {
                alert('You must be a member or leader of this team to open its workspace.');
              }
            }}
            onUpdateTeam={handleUpdateTeam}
            onDeleteTeam={handleDeleteTeam}
            currentUser={currentUser}
          />
        )}

        {/* PROJECTS KANBAN WORKSPACE */}
        {currentView === 'PROJECTS' && (
          activeTeamId ? (
            <Projects
              kanbanTasks={kanbanTasks}
              onMoveTask={moveTask}
              onAddTaskClick={() => setShowAddTaskModal(true)}
              onCollaboratorsClick={() => setCurrentView('COLLABORATORS')}
              onFinalSubmit={handleFinalSubmit}
              projectStatus={selectedProject?.status || 'IN_PROGRESS'}
              project={selectedProject}
              team={teams.find(t => t.id === activeTeamId)}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              currentUser={currentUser}
            />
          ) : (
            <div className="animate-fade-in" style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: '#f9fafb', borderRadius: '16px', border: '1px dashed #d1d5db', margin: '2rem' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" style={{ margin: '0 auto 1.5rem auto' }}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>You haven't joined any teams</h2>
              <p style={{ color: '#6b7280', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>Create a team or join an existing one in the Explore Projects section to unlock your workspace.</p>
              <button className="btn-primary" onClick={() => setCurrentView('EXPLORE_PROJECTS')}>
                Explore Projects
              </button>
            </div>
          )
        )}

        {/* COLLABORATORS (now uses API data) */}
        {currentView === 'COLLABORATORS' && (
          <Collaborators
            collaboratorsData={collaboratorsData}
            collabSearch={collabSearch}
            collabFilter={collabFilter}
            setCollabFilter={setCollabFilter}
            collabAvailableOnly={collabAvailableOnly}
            setCollabAvailableOnly={setCollabAvailableOnly}
            onFindMatchClick={() => setCurrentView('MATCHMAKING')}
            onViewProfile={(userId) => {
              setViewingUserId(userId);
              setCurrentView('PUBLIC_PROFILE');
            }}
          />
        )}

        {/* MATCHMAKING (now uses API data + real invite) */}
        {currentView === 'MATCHMAKING' && (
          <Matchmaking
            teammatesRecommendations={teammatesRecommendations}
            matchmakeSearch={matchmakeSearch}
            onInviteMember={handleInviteMember}
            teams={teams}
          />
        )}

        {/* PUBLIC PROFILE (ANY USER) */}
        {currentView === 'PUBLIC_PROFILE' && (
          <PublicProfile
            profileUser={users.find(u => u.id === (viewingUserId || currentUser?.id))}
            isCurrentUser={!viewingUserId || viewingUserId === currentUser?.id}
            onEditProfileClick={() => setCurrentView('EDIT_PROFILE')}
          />
        )}

        {/* EDIT PROFILE */}
        {currentView === 'EDIT_PROFILE' && (
          <EditProfile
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

      {/* MODAL: NEW PROJECT CREATION */}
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
                <label className="form-label" style={{ paddingLeft: 0 }}>Required Skills (comma-separated)</label>
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  placeholder="e.g. React, Python, UI/UX Design"
                  value={newProjectSkills}
                  onChange={(e) => setNewProjectSkills(e.target.value)}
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

      {/* MODAL: ADD KANBAN TASK */}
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
