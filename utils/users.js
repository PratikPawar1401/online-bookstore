const users = [];

const isValid = (username) => {
  return typeof username === 'string' && username.trim().length > 0;
};

const authenticatedUser = (username, password) => {
  return users.some((user) => user.username === username && user.password === password);
};

const addUser = (username, password) => {
  if (!isValid(username) || !password) {
    return { ok: false, message: 'Username and password are required' };
  }

  const exists = users.some((user) => user.username === username);
  if (exists) {
    return { ok: false, message: 'User already exists' };
  }

  users.push({ username, password });
  return { ok: true, message: 'User successfully registered' };
};

module.exports = {
  users,
  isValid,
  authenticatedUser,
  addUser,
};
