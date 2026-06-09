import Project from '../models/Project.js';
import { publishEvent } from '../config/rabbitmq.js';

const resolvers = {
  Query: {
    getProjects: async () => {
      return await Project.findAll();
    },
  },
  Mutation: {
    createProject: async (parent, { title, description, requiredSkills, category, deadline, requestorId }) => {
      return await Project.create({
        title,
        description,
        category: category || null,
        deadline: deadline || null,
        status: 'OPEN',
        requiredSkills: requiredSkills || [],
        creatorId: requestorId || null,
      });
    },
    updateProject: async (parent, { projectId, title, description, requiredSkills, category, deadline, requestorId }) => {
      const project = await Project.findByPk(projectId);
      if (!project) throw new Error("Project not found");
      if (project.creatorId && project.creatorId !== requestorId) throw new Error("Unauthorized");
      if (title !== undefined) project.title = title;
      if (description !== undefined) project.description = description;
      if (requiredSkills !== undefined) project.requiredSkills = requiredSkills;
      if (category !== undefined) project.category = category;
      if (deadline !== undefined) project.deadline = deadline;
      await project.save();
      return project;
    },
    deleteProject: async (parent, { projectId, requestorId }) => {
      const project = await Project.findByPk(projectId);
      if (!project) throw new Error("Project not found");
      if (project.creatorId && project.creatorId !== requestorId) throw new Error("Unauthorized");
      await project.destroy();
      return true;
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
