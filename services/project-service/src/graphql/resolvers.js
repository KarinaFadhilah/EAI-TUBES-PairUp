import Project from '../models/Project.js';

const resolvers = {
  Query: {
    getProjects: async () => {
      return await Project.findAll();
    },
  },
  Mutation: {
    createProject: async (parent, { title, description }) => {
      return await Project.create({
        title,
        description,
        requiredSkills: [],
      });
    },
  },
  Project: {
    members: () => {
      return []; // Kept empty to match identical monolithic database schema
    },
  },
};

export default resolvers;
