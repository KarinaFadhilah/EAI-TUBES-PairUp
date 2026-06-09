import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:4001/';
const PROJECT_SERVICE_URL = process.env.PROJECT_SERVICE_URL || 'http://localhost:4002/';
const TEAM_SERVICE_URL = process.env.TEAM_SERVICE_URL || 'http://localhost:4003/';

console.log('Gateway routing to:');
console.log(`- User Service: ${USER_SERVICE_URL}`);
console.log(`- Project Service: ${PROJECT_SERVICE_URL}`);
console.log(`- Team Service: ${TEAM_SERVICE_URL}`);

// Initialize ApolloGateway with IntrospectAndCompose
const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'users', url: USER_SERVICE_URL },
      { name: 'projects', url: PROJECT_SERVICE_URL },
      { name: 'teams', url: TEAM_SERVICE_URL },
    ],
  }),
});

// Initialize ApolloServer with the gateway
const server = new ApolloServer({
  gateway,
});

// Start API Gateway on port 4000
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`API Gateway ready at ${url}`);
