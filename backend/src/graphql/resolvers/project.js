let projects = [];

const getProjects = () => {
  return projects;
};

const createProject = (parent, { title, description }) => {
  const newProject = {
    id: Date.now().toString(),
    title,
    description,
    requiredSkills: [],
    members: []
  };
  projects.push(newProject);
  return newProject;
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
