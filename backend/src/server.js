import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import resolvers from './graphql/resolvers/index.js';
import sequelize from './config/db.js';

// Resolve __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Construct paths to schema files
const userSchemaPath = path.join(__dirname, 'graphql', 'schemas', 'user.graphql');
const projectSchemaPath = path.join(__dirname, 'graphql', 'schemas', 'project.graphql');

// Read schema files
const userSchema = readFileSync(userSchemaPath, 'utf-8');
const projectSchema = readFileSync(projectSchemaPath, 'utf-8');

// Combine schema contents into a single typeDefs string
const typeDefs = `${userSchema}\n${projectSchema}`;

// Sync database before starting Apollo Server
try {
  await sequelize.sync({ alter: true });
  console.log('Database synced successfully.');
} catch (error) {
  console.error('Failed to sync database:', error);
}

// Initialize ApolloServer
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start Apollo Server in standalone mode on port 4000
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Server ready at ${url}`);
