import Team from '../models/Team.js';
import { publishEvent } from '../config/rabbitmq.js';

const resolvers = {
  Query: {
    getTeams: async () => {
      return await Team.findAll();
    },
  },
  Mutation: {
    createTeam: async (parent, { teamName, leaderId }) => {
      const team = await Team.create({
        teamName,
        leaderId,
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

      const members = team.memberIds || [];
      if (!members.includes(memberId)) {
        members.push(memberId);
        team.memberIds = members;
        await team.save();
      }

      // Publish RabbitMQ Event for EAI
      await publishEvent('team.invited', {
        teamId: team.id,
        teamName: team.teamName,
        inviteeId: memberId,
      });

      return team;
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
};

export default resolvers;
