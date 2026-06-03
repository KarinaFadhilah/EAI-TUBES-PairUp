const GRAPHQL_ENDPOINT = 'http://localhost:4000/';

/**
 * Generic helper to execute GraphQL Queries and Mutations via standard Fetch API
 * @param {string} query - The GraphQL query or mutation string
 * @param {object} variables - Optional variables object
 * @returns {Promise<object>} The GraphQL data object
 */
const executeGraphQL = async (query, variables = {}) => {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  const result = await response.json();
  if (result.errors && result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }
  return result.data;
};

// ==========================================
// 1. USER SERVICE APIs
// ==========================================

/**
 * Fetch all registered students
 */
export const getUsers = async () => {
  const query = `
    query GetUsers {
      getUsers {
        id
        name
        email
        university
        major
        batch
        skills
        headline
        about
      }
    }
  `;
  const data = await executeGraphQL(query);
  return data.getUsers;
};

/**
 * Register a new student profile
 * @param {object} params - { name, email, university, major, batch }
 */
export const registerUser = async ({ name, email, university, major, batch }) => {
  const mutation = `
    mutation RegisterUser($name: String!, $email: String!, $university: String!, $major: String, $batch: String) {
      registerUser(name: $name, email: $email, university: $university, major: $major, batch: $batch) {
        id
        name
        email
        university
        major
        batch
        skills
      }
    }
  `;
  const data = await executeGraphQL(mutation, { name, email, university, major, batch });
  return data.registerUser;
};

/**
 * Update an existing user's profile
 * @param {object} params - { id, name, major, batch, skills, headline, about }
 */
export const updateUser = async ({ id, name, major, batch, skills, headline, about }) => {
  const mutation = `
    mutation UpdateUser($id: ID!, $name: String, $major: String, $batch: String, $skills: [String], $headline: String, $about: String) {
      updateUser(id: $id, name: $name, major: $major, batch: $batch, skills: $skills, headline: $headline, about: $about) {
        id
        name
        email
        university
        major
        batch
        skills
        headline
        about
      }
    }
  `;
  const data = await executeGraphQL(mutation, { id, name, major, batch, skills, headline, about });
  return data.updateUser;
};

// ==========================================
// 2. PROJECT SERVICE APIs
// ==========================================

/**
 * Fetch all projects with full details
 */
export const getProjects = async () => {
  const query = `
    query GetProjects {
      getProjects {
        id
        title
        description
        requiredSkills
        category
        deadline
        status
        members {
          id
        }
      }
    }
  `;
  const data = await executeGraphQL(query);
  return data.getProjects;
};

/**
 * Create a new project
 * @param {object} params - { title, description, requiredSkills, category, deadline, requestorId }
 */
export const createProject = async ({ title, description, requiredSkills, category, deadline, requestorId }) => {
  const mutation = `
    mutation CreateProject($title: String!, $description: String!, $requiredSkills: [String], $category: String, $deadline: String, $requestorId: ID!) {
      createProject(title: $title, description: $description, requiredSkills: $requiredSkills, category: $category, deadline: $deadline, requestorId: $requestorId) {
        id
        title
        description
        requiredSkills
        category
        deadline
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { title, description, requiredSkills, category, deadline, requestorId });
  return data.createProject;
};

/**
 * Update an existing project
 */
export const updateProject = async ({ projectId, title, description, requiredSkills, category, deadline, requestorId }) => {
  const mutation = `
    mutation UpdateProject($projectId: ID!, $title: String, $description: String, $requiredSkills: [String], $category: String, $deadline: String, $requestorId: ID!) {
      updateProject(projectId: $projectId, title: $title, description: $description, requiredSkills: $requiredSkills, category: $category, deadline: $deadline, requestorId: $requestorId) {
        id
        title
        description
        requiredSkills
        category
        deadline
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { projectId, title, description, requiredSkills, category, deadline, requestorId });
  return data.updateProject;
};

/**
 * Delete a project
 */
export const deleteProject = async ({ projectId, requestorId }) => {
  const mutation = `
    mutation DeleteProject($projectId: ID!, $requestorId: ID!) {
      deleteProject(projectId: $projectId, requestorId: $requestorId)
    }
  `;
  const data = await executeGraphQL(mutation, { projectId, requestorId });
  return data.deleteProject;
};

/**
 * Submit a final project for review
 * @param {object} params - { projectId, submissionLink }
 */
export const submitFinalProject = async ({ projectId, submissionLink }) => {
  const mutation = `
    mutation SubmitFinalProject($projectId: ID!, $submissionLink: String!) {
      submitFinalProject(projectId: $projectId, submissionLink: $submissionLink) {
        id
        title
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { projectId, submissionLink });
  return data.submitFinalProject;
};

// ==========================================
// 3. TEAM SERVICE APIs
// ==========================================

/**
 * Fetch all active collaboration teams
 */
export const getTeams = async () => {
  const query = `
    query GetTeams {
      getTeams {
        id
        teamName
        projectId
        leader {
          id
          name
          email
          university
        }
        members {
          id
          name
          email
        }
      }
    }
  `;
  const data = await executeGraphQL(query);
  return data.getTeams;
};

/**
 * Form a new team
 * @param {object} params - { teamName, leaderId, projectId }
 */
export const createTeam = async ({ teamName, leaderId, projectId }) => {
  const mutation = `
    mutation CreateTeam($teamName: String!, $leaderId: ID!, $projectId: ID) {
      createTeam(teamName: $teamName, leaderId: $leaderId, projectId: $projectId) {
        id
        teamName
        projectId
        leader {
          id
          name
        }
        members {
          id
          name
        }
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamName, leaderId, projectId });
  return data.createTeam;
};

/**
 * Update a team
 */
export const updateTeam = async ({ teamId, teamName, requestorId }) => {
  const mutation = `
    mutation UpdateTeam($teamId: ID!, $teamName: String, $requestorId: ID!) {
      updateTeam(teamId: $teamId, teamName: $teamName, requestorId: $requestorId) {
        id
        teamName
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamId, teamName, requestorId });
  return data.updateTeam;
};

/**
 * Delete a team
 */
export const deleteTeam = async ({ teamId, requestorId }) => {
  const mutation = `
    mutation DeleteTeam($teamId: ID!, $requestorId: ID!) {
      deleteTeam(teamId: $teamId, requestorId: $requestorId)
    }
  `;
  const data = await executeGraphQL(mutation, { teamId, requestorId });
  return data.deleteTeam;
};

/**
 * Invite a student to join a team (creates an INVITATION Application)
 * @param {object} params - { teamId, memberId }
 */
export const inviteMember = async ({ teamId, memberId }) => {
  const mutation = `
    mutation InviteMember($teamId: ID!, $memberId: ID!) {
      inviteMember(teamId: $teamId, memberId: $memberId) {
        id
        teamName
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamId, memberId });
  return data.inviteMember;
};

/**
 * Apply to join an existing team
 * @param {object} params - { teamId, userId, message }
 */
export const applyToJoin = async ({ teamId, userId, message }) => {
  const mutation = `
    mutation ApplyToJoin($teamId: ID!, $userId: ID!, $message: String) {
      applyToJoin(teamId: $teamId, userId: $userId, message: $message) {
        id
        teamId
        user {
          id
          name
        }
        message
        type
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamId, userId, message });
  return data.applyToJoin;
};

/**
 * Accept or Decline a team application/invitation
 * @param {object} params - { applicationId, status: 'ACCEPTED' | 'DECLINED' }
 */
export const respondToApplication = async ({ applicationId, status }) => {
  const mutation = `
    mutation RespondToApplication($applicationId: ID!, $status: String!) {
      respondToApplication(applicationId: $applicationId, status: $status) {
        id
        teamId
        user {
          id
          name
        }
        type
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { applicationId, status });
  return data.respondToApplication;
};

/**
 * Get all applications for a specific team
 * @param {string} teamId
 */
export const getApplications = async (userId) => {
  const query = `
    query GetApplications($userId: ID) {
      getApplications(userId: $userId) {
        id
        teamId
        user {
          id
          name
          email
        }
        message
        type
        status
      }
    }
  `;
  const data = await executeGraphQL(query, { userId });
  return data.getApplications;
};

/**
 * Create a new task within a team's Kanban board
 * @param {object} params - { teamId, title, description, assignedMemberId, requestorId }
 */
export const createTask = async ({ teamId, title, description, assignedMemberId, requestorId }) => {
  const mutation = `
    mutation CreateTask($teamId: ID!, $title: String!, $description: String, $assignedMemberId: ID, $requestorId: ID) {
      createTask(teamId: $teamId, title: $title, description: $description, assignedMemberId: $assignedMemberId, requestorId: $requestorId) {
        id
        teamId
        title
        description
        status
        assignedMember {
          id
          name
        }
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamId, title, description, assignedMemberId, requestorId });
  return data.createTask;
};

/**
 * Update an existing task
 */
export const updateTask = async ({ taskId, title, description, status, assignedMemberId, requestorId }) => {
  const mutation = `
    mutation UpdateTask($taskId: ID!, $title: String, $description: String, $status: String, $assignedMemberId: ID, $requestorId: ID!) {
      updateTask(taskId: $taskId, title: $title, description: $description, status: $status, assignedMemberId: $assignedMemberId, requestorId: $requestorId) {
        id
        title
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { taskId, title, description, status, assignedMemberId, requestorId });
  return data.updateTask;
};

/**
 * Delete a task
 */
export const deleteTask = async ({ taskId, requestorId }) => {
  const mutation = `
    mutation DeleteTask($taskId: ID!, $requestorId: ID!) {
      deleteTask(taskId: $taskId, requestorId: $requestorId)
    }
  `;
  const data = await executeGraphQL(mutation, { taskId, requestorId });
  return data.deleteTask;
};

/**
 * Update a task's status on the Kanban board
 * @param {object} params - { taskId, status: 'TODO' | 'IN_PROGRESS' | 'DONE' }
 */
export const updateTaskStatus = async ({ taskId, status }) => {
  const mutation = `
    mutation UpdateTaskStatus($taskId: ID!, $status: String!) {
      updateTaskStatus(taskId: $taskId, status: $status) {
        id
        title
        status
      }
    }
  `;
  const data = await executeGraphQL(mutation, { taskId, status });
  return data.updateTaskStatus;
};

/**
 * Fetch all tasks for a specific team
 * @param {string} teamId
 */
export const getTasks = async (teamId) => {
  const query = `
    query GetTasks($teamId: ID!) {
      getTasks(teamId: $teamId) {
        id
        teamId
        title
        description
        status
        assignedMember {
          id
          name
        }
      }
    }
  `;
  const data = await executeGraphQL(query, { teamId });
  return data.getTasks;
};
