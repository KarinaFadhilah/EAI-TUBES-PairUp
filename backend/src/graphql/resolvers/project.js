import Project from '../../models/Project.js';

const getProjects = async () => {
  return await Project.findAll();
};

const createProject = async (parent, { title, description }) => {
  return await Project.create({
    title,
    description,
    requiredSkills: []
  });
};

const projectResolvers = {
  Query: {
    getProjects
  },
  Mutation: {
    createProject
  }
};

export default projectResolvers;
