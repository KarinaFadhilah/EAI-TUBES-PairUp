import userResolvers from './user.js';
import projectResolvers from './project.js';

const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...projectResolvers.Query
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...projectResolvers.Mutation
  }
};

export default resolvers;
