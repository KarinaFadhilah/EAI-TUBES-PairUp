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
  },
  User: {
    __resolveReference: async (reference) => {
      return await User.findByPk(reference.id);
    },
  },
};

export default resolvers;
