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

async function debugFlow() {
  console.log('--- STARTING NOTIFICATION DEBUG ---');

  try {
    // 1. Create User A (Leader)
    const leaderRes = await executeGraphQL(`
      mutation { registerUser(name: "Leader A", email: "leader_${Date.now()}@test.com", university: "Tech") { id } }
    `);
    const leaderId = leaderRes.registerUser.id;
    console.log('1. Created Leader:', leaderId);

    // 2. Create User B (Applicant)
    const applicantRes = await executeGraphQL(`
      mutation { registerUser(name: "Applicant B", email: "applicant_${Date.now()}@test.com", university: "Tech") { id } }
    `);
    const applicantId = applicantRes.registerUser.id;
    console.log('2. Created Applicant:', applicantId);

    // 3. Create Project
    const projectRes = await executeGraphQL(`
      mutation { createProject(title: "Awesome Project", description: "Test") { id } }
    `);
    const projectId = projectRes.createProject.id;
    console.log('3. Created Project:', projectId);

    // 4. Create Team led by User A
    const teamRes = await executeGraphQL(`
      mutation { createTeam(teamName: "Team Alpha", leaderId: "${leaderId}", projectId: "${projectId}") { id } }
    `);
    const teamId = teamRes.createTeam.id;
    console.log('4. Created Team:', teamId);

    // 5. User B applies to join Team Alpha
    const applyRes = await executeGraphQL(`
      mutation { applyToJoin(teamId: "${teamId}", userId: "${applicantId}", message: "Let me in!") { id status type } }
    `);
    console.log('5. Applicant applied:', applyRes.applyToJoin);

    // 6. User A (Leader) checks their notifications (getApplications by userId)
    const appsRes = await executeGraphQL(`
      query { getApplications(userId: "${leaderId}") { id type status user { name } } }
    `);
    console.log('6. Leader Apps:', appsRes.getApplications);
    
    if (appsRes.getApplications.length === 0) {
        console.error("BUG CONFIRMED: Leader A did not receive the application notification.");
    } else {
        console.log("SUCCESS: Leader A received the notification:", appsRes.getApplications[0]);
    }

  } catch (error) {
    console.error('\n❌ TEST FAILED:', error);
  }
}

debugFlow();
