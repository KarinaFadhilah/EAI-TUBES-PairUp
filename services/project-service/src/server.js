import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import gql from 'graphql-tag';
import resolvers from './graphql/resolvers.js';
import sequelize from './config/db.js';

// Resolve __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Construct paths to schema file
const schemaPath = path.join(__dirname, 'graphql', 'schema.graphql');
const typeDefs = gql(readFileSync(schemaPath, 'utf-8'));

// Sync database before starting Subgraph Server
try {
  await sequelize.sync({ alter: true });
  console.log('Project database synced successfully.');
} catch (error) {
  console.error('Failed to sync Project database:', error);
}

// Initialize ApolloServer with buildSubgraphSchema
const server = new ApolloServer({
  schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
});

// Start Subgraph Server on port 4002
const { url } = await startStandaloneServer(server, {
  listen: { port: 4002 },
});

console.log(`Project Service Subgraph ready at ${url}`);
