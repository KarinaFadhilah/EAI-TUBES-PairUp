import Team from '../models/Team.js';
import Application from '../models/Application.js';
import Task from '../models/Task.js';
import { publishEvent } from '../config/rabbitmq.js';

const resolvers = {
  Query: {
    getTeams: async () => {
      return await Team.findAll();
    },
    getApplications: async (parent, { teamId, userId }) => {
      if (teamId) {
        return await Application.findAll({ where: { teamId } });
      }
      if (userId) {
        const myTeams = await Team.findAll({ where: { leaderId: userId } });
        const myTeamIds = myTeams.map(t => t.id);
        const allApps = await Application.findAll();
        return allApps.filter(app => 
          (app.userId === userId && app.type === 'INVITATION') || 
          (myTeamIds.includes(app.teamId) && app.type === 'APPLICATION')
        );
      }
      return [];
    },
    getTasks: async (parent, { teamId }) => {
      return await Task.findAll({ where: { teamId } });
    },
  },
  Mutation: {
    createTeam: async (parent, { teamName, leaderId, projectId }) => {
      const team = await Team.create({
        teamName,
        leaderId,
        projectId: projectId || null,
        memberIds: [leaderId],
      });

      // Publish RabbitMQ Event for EAI
      await publishEvent('team.created', {
        teamId: team.id,
        teamName: team.teamName,
        leaderId: team.leaderId,
      });

      return team;
    },
    inviteMember: async (parent, { teamId, memberId }) => {
      const team = await Team.findByPk(teamId);
      if (!team) throw new Error('Team not found');

      // Create an invitation application in PENDING status
      const invitation = await Application.create({
        teamId,
        userId: memberId,
        message: 'You have been invited by the team leader.',
        type: 'INVITATION',
        status: 'PENDING',
      });

      // Publish RabbitMQ Event for EAI
      await publishEvent('team.invited', {
        teamId: team.id,
        teamName: team.teamName,
        inviteeId: memberId,
        applicationId: invitation.id,
      });

      return team;
    },
    applyToJoin: async (parent, { teamId, userId, message }) => {
      const team = await Team.findByPk(teamId);
      if (!team) throw new Error('Team not found');

      const app = await Application.create({
        teamId,
        userId,
        message: message || '',
        type: 'APPLICATION',
        status: 'PENDING',
      });

      // Publish RabbitMQ event for EAI Integration
      await publishEvent('team.application_submitted', {
        applicationId: app.id,
        teamId,
        userId,
        teamName: team.teamName,
      });

      return app;
    },
    respondToApplication: async (parent, { applicationId, status }) => {
      const app = await Application.findByPk(applicationId);
      if (!app) throw new Error('Application not found');

      app.status = status;
      await app.save();

      // Business workflow: if accepted, automatically insert user to the team's member list!
      if (status === 'ACCEPTED') {
        const team = await Team.findByPk(app.teamId);
        if (team) {
          const members = team.memberIds || [];
          if (!members.includes(app.userId)) {
            team.memberIds = [...members, app.userId];
            team.changed('memberIds', true);
            await team.save();
          }
        }
      }

      // Publish RabbitMQ event for EAI Integration
      await publishEvent('team.application_resolved', {
        applicationId: app.id,
        teamId: app.teamId,
        userId: app.userId,
        status: app.status,
      });

      return app;
    },
    createTask: async (parent, { teamId, title, description, assignedMemberId, requestorId }) => {
      const task = await Task.create({
        teamId,
        title,
        description: description || null,
        assignedMemberId: assignedMemberId || null,
        status: 'TODO',
        creatorId: requestorId || null,
      });

      // Publish RabbitMQ event for EAI Integration
      await publishEvent('task.created', {
        taskId: task.id,
        teamId,
        title: task.title,
        assignedMemberId,
      });

      return task;
    },
    updateTeam: async (parent, { teamId, teamName, requestorId }) => {
      const team = await Team.findByPk(teamId);
      if (!team) throw new Error("Team not found");
      if (team.leaderId !== requestorId) throw new Error("Unauthorized");
      if (teamName !== undefined) team.teamName = teamName;
      await team.save();
      return team;
    },
    deleteTeam: async (parent, { teamId, requestorId }) => {
      const team = await Team.findByPk(teamId);
      if (!team) throw new Error("Team not found");
      if (team.leaderId !== requestorId) throw new Error("Unauthorized");
      await team.destroy();
      return true;
    },
    updateTask: async (parent, { taskId, title, description, status, assignedMemberId, requestorId }) => {
      const task = await Task.findByPk(taskId);
      if (!task) throw new Error("Task not found");
      const team = await Team.findByPk(task.teamId);
      if (!team) throw new Error("Team not found");
      
      const isLeader = team.leaderId === requestorId;
      const isCreator = task.creatorId && task.creatorId === requestorId;
      if (!isLeader && !isCreator) throw new Error("Unauthorized");

      if (title !== undefined) task.title = title;
      if (description !== undefined) task.description = description;
      if (status !== undefined) task.status = status;
      if (assignedMemberId !== undefined) task.assignedMemberId = assignedMemberId;
      await task.save();
      
      await publishEvent('task.updated', {
        taskId: task.id,
        teamId: task.teamId,
        status: task.status,
      });
      return task;
    },
    deleteTask: async (parent, { taskId, requestorId }) => {
      const task = await Task.findByPk(taskId);
      if (!task) throw new Error("Task not found");
      const team = await Team.findByPk(task.teamId);
      if (!team) throw new Error("Team not found");

      const isLeader = team.leaderId === requestorId;
      const isCreator = task.creatorId && task.creatorId === requestorId;
      if (!isLeader && !isCreator) throw new Error("Unauthorized");

      await task.destroy();
      return true;
    },
    updateTaskStatus: async (parent, { taskId, status }) => {
      const task = await Task.findByPk(taskId);
      if (!task) throw new Error('Task not found');

      task.status = status;
      await task.save();

      // Publish RabbitMQ event for EAI Integration
      await publishEvent('task.updated', {
        taskId: task.id,
        teamId: task.teamId,
        status: task.status,
      });

      return task;
    },
  },
  Team: {
    leader: (team) => {
      // Return User reference stub to Gateway for Apollo Federation
      return { __typename: 'User', id: team.leaderId };
    },
    members: (team) => {
      // Return User reference stubs to Gateway for Apollo Federation
      return (team.memberIds || []).map((id) => ({
        __typename: 'User',
        id,
      }));
    },
  },
  Application: {
    user: (app) => {
      // Return User reference stub to Gateway for Apollo Federation
      return { __typename: 'User', id: app.userId };
    },
  },
  Task: {
    assignedMember: (task) => {
      if (!task.assignedMemberId) return null;
      // Return User reference stub to Gateway for Apollo Federation
      return { __typename: 'User', id: task.assignedMemberId };
    },
  },
};

export default resolvers;
