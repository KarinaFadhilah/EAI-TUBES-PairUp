let users = [];

const getUsers = () => {
  return users;
};

const registerUser = (parent, { name, email, university }) => {
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    university,
    skills: []
  };
  users.push(newUser);
  return newUser;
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
