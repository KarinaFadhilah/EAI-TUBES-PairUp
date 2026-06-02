import Project from '../models/Project.js';
import { publishEvent } from '../config/rabbitmq.js';

const resolvers = {
  Query: {
    getProjects: async () => {
      return await Project.findAll();
    },
  },
  Mutation: {
    createProject: async (parent, { title, description, category, deadline }) => {
      return await Project.create({
        title,
        description,
        category: category || null,
        deadline: deadline || null,
        status: 'OPEN',
        requiredSkills: [],
      });
    },
    submitFinalProject: async (parent, { projectId, submissionLink }) => {
      const project = await Project.findByPk(projectId);
      if (!project) throw new Error('Project not found');

      project.status = 'SUBMITTED';
      await project.save();

      // Publish RabbitMQ event for EAI Integration
      await publishEvent('project.submitted', {
        projectId: project.id,
        title: project.title,
        submissionLink,
      });

      return project;
    },
  },
  Project: {
    members: () => {
      return []; // Kept empty to match identical monolithic database schema
    },
  },
};

export default resolvers;
