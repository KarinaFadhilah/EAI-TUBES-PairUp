import User from '../models/User.js';

const resolvers = {
  Query: {
    getUsers: async () => {
      return await User.findAll();
    },
  },
  Mutation: {
    registerUser: async (parent, { name, email, university }) => {
      return await User.create({
        name,
        email,
        university,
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
