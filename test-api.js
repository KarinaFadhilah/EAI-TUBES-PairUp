const fetch = require('node-fetch');

const API_URL = 'http://localhost:4000/';

async function executeGraphQL(query, variables = {}) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  
  const result = await response.json();
  if (result.errors && result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }
  return result.data;
}

async function runTests() {
  console.log('--- STARTING BACKEND INTEGRATION TESTS ---');

  try {
    // 1. Test User Registration
    console.log('\n[1] Testing User Registration...');
    const registerMutation = `
      mutation RegisterUser($name: String!, $email: String!, $university: String!, $major: String, $batch: String) {
        registerUser(name: $name, email: $email, university: $university, major: $major, batch: $batch) {
          id
          name
          email
        }
      }
    `;
    const userRes = await executeGraphQL(registerMutation, {
      name: 'Test Agent',
      email: `test_${Date.now()}@agent.com`,
      university: 'Tech University',
      major: 'Computer Science',
      batch: '2025'
    });
    const userId = userRes.registerUser.id;
    console.log('✅ User registered successfully. ID:', userId);

    // 2. Test Profile Update (New Feature)
    console.log('\n[2] Testing Profile Update...');
    const updateMutation = `
      mutation UpdateUser($id: ID!, $headline: String, $about: String, $skills: [String]) {
        updateUser(id: $id, headline: $headline, about: $about, skills: $skills) {
          id
          headline
          about
          skills
        }
      }
    `;
    const updateRes = await executeGraphQL(updateMutation, {
      id: userId,
      headline: 'Full Stack Developer',
      about: 'I love writing integration tests.',
      skills: ['Node.js', 'GraphQL', 'React']
    });
    console.log('✅ Profile updated successfully:', updateRes.updateUser.headline);

    // 3. Test Project Creation (New feature: requiredSkills, category, deadline)
    console.log('\n[3] Testing Project Creation...');
    const createProjectMutation = `
      mutation CreateProject($title: String!, $description: String!, $requiredSkills: [String], $category: String, $deadline: String) {
        createProject(title: $title, description: $description, requiredSkills: $requiredSkills, category: $category, deadline: $deadline) {
          id
          title
          status
        }
      }
    `;
    const projectRes = await executeGraphQL(createProjectMutation, {
      title: 'Automated EAI Testing',
      description: 'Building an automated suite to test microservices.',
      requiredSkills: ['Node.js', 'Docker'],
      category: 'Internal Tooling',
      deadline: '2026-12-31'
    });
    const projectId = projectRes.createProject.id;
    console.log('✅ Project created successfully. ID:', projectId);

    // 4. Test Team Creation (New Feature: projectId)
    console.log('\n[4] Testing Team Creation & Project Association...');
    const createTeamMutation = `
      mutation CreateTeam($teamName: String!, $leaderId: ID!, $projectId: ID) {
        createTeam(teamName: $teamName, leaderId: $leaderId, projectId: $projectId) {
          id
          teamName
        }
      }
    `;
    const teamRes = await executeGraphQL(createTeamMutation, {
      teamName: 'Quality Assurance Team',
      leaderId: userId,
      projectId: projectId
    });
    const teamId = teamRes.createTeam.id;
    console.log('✅ Team created successfully. ID:', teamId);

    // 5. Test Kanban Task Creation
    console.log('\n[5] Testing Kanban Task Creation...');
    const createTaskMutation = `
      mutation CreateTask($teamId: ID!, $title: String!, $description: String) {
        createTask(teamId: $teamId, title: $title, description: $description) {
          id
          title
          status
        }
      }
    `;
    const taskRes = await executeGraphQL(createTaskMutation, {
      teamId: teamId,
      title: 'Write test scripts',
      description: 'Cover all new GraphQL mutations.'
    });
    console.log('✅ Kanban task created successfully. Status:', taskRes.createTask.status);

    // 6. Test Final Project Submission
    console.log('\n[6] Testing Final Project Submission...');
    const submitProjectMutation = `
      mutation SubmitFinalProject($projectId: ID!, $submissionLink: String!) {
        submitFinalProject(projectId: $projectId, submissionLink: $submissionLink) {
          id
          status
        }
      }
    `;
    const submitRes = await executeGraphQL(submitProjectMutation, {
      projectId: projectId,
      submissionLink: 'https://github.com/pairup/test'
    });
    console.log('✅ Final project submitted successfully. New Status:', submitRes.submitFinalProject.status);

    console.log('\n🎉 ALL INTEGRATION TESTS PASSED SUCCESSFULLY! 🎉');

  } catch (error) {
    console.error('\n❌ TEST FAILED:', error.message);
  }
}

runTests();
