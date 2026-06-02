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
        skills
      }
    }
  `;
  const data = await executeGraphQL(query);
  return data.getUsers;
};

/**
 * Register a new student profile
 * @param {object} params - { name, email, university }
 */
export const registerUser = async ({ name, email, university }) => {
  const mutation = `
    mutation RegisterUser($name: String!, $email: String!, $university: String!) {
      registerUser(name: $name, email: $email, university: $university) {
        id
        name
        email
        university
      }
    }
  `;
  const data = await executeGraphQL(mutation, { name, email, university });
  return data.registerUser;
};

// ==========================================
// 2. PROJECT SERVICE APIs
// ==========================================

/**
 * Fetch all projects
 */
export const getProjects = async () => {
  const query = `
    query GetProjects {
      getProjects {
        id
        title
        description
        requiredSkills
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
 * @param {object} params - { title, description }
 */
export const createProject = async ({ title, description }) => {
  const mutation = `
    mutation CreateProject($title: String!, $description: String!) {
      createProject(title: $title, description: $description) {
        id
        title
      }
    }
  `;
  const data = await executeGraphQL(mutation, { title, description });
  return data.createProject;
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
        leader {
          id
          name
          university
        }
        members {
          id
          name
        }
      }
    }
  `;
  const data = await executeGraphQL(query);
  return data.getTeams;
};

/**
 * Form a new team
 * @param {object} params - { teamName, leaderId }
 */
export const createTeam = async ({ teamName, leaderId }) => {
  const mutation = `
    mutation CreateTeam($teamName: String!, $leaderId: ID!) {
      createTeam(teamName: $teamName, leaderId: $leaderId) {
        id
        teamName
      }
    }
  `;
  const data = await executeGraphQL(mutation, { teamName, leaderId });
  return data.createTeam;
};

/**
 * Invite a student to join a team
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
