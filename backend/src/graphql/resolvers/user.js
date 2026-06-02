import User from '../../models/User.js';

const getUsers = async () => {
  return await User.findAll();
};

const registerUser = async (parent, { name, email, university }) => {
  return await User.create({
    name,
    email,
    university,
    skills: []
  });
};

const userResolvers = {
  Query: {
    getUsers
  },
  Mutation: {
    registerUser
  }
};

export default userResolvers;
