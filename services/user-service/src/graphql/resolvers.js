import User from '../models/User.js';

const resolvers = {
  Query: {
    getUsers: async () => {
      return await User.findAll();
    },
  },
  Mutation: {
    registerUser: async (parent, { name, email, university, major, batch }) => {
      return await User.create({
        name,
        email,
        university,
        major: major || null,
        batch: batch || null,
        skills: [],
      });
    },
    updateUser: async (parent, { id, name, major, batch, skills, headline, about }) => {
      const user = await User.findByPk(id);
      if (!user) {
        throw new Error('User not found');
      }
      if (name !== undefined && name !== null) user.name = name;
      if (major !== undefined && major !== null) user.major = major;
      if (batch !== undefined && batch !== null) user.batch = batch;
      if (skills !== undefined && skills !== null) user.skills = skills;
      if (headline !== undefined && headline !== null) user.headline = headline;
      if (about !== undefined && about !== null) user.about = about;
      await user.save();
      return user;
    },
  },
  User: {
    __resolveReference: async (reference) => {
      return await User.findByPk(reference.id);
    },
  },
};

export default resolvers;
