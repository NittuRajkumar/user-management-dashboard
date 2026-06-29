import axios from 'axios';

const client = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/users',
  timeout: 8000
});

const normalizeUser = (user) => {
  const [firstName, ...rest] = (user.name || '').split(' ');
  const lastName = rest.join(' ') || 'User';

  return {
    id: user.id,
    firstName: firstName || 'Unknown',
    lastName: lastName || 'Unknown',
    email: user.email || '',
    department: user.department || 'IT'
  };
};

export const getUsers = async () => {
  const response = await client.get('/');
  if (!response?.data) {
    throw new Error('Invalid response from server');
  }
  return response.data.map(normalizeUser);
};

export const createUser = async (userData) => {
  const payload = {
    name: `${userData.firstName} ${userData.lastName}`,
    email: userData.email,
    department: userData.department
  };
  const response = await client.post('/', payload);
  if (!response?.data) {
    throw new Error('Could not create user');
  }
  return normalizeUser({ ...response.data, ...payload, id: response.data.id || Date.now() });
};

export const updateUser = async (id, userData) => {
  const payload = {
    id,
    name: `${userData.firstName} ${userData.lastName}`,
    email: userData.email,
    department: userData.department
  };
  const response = await client.put(`/${id}`, payload);
  if (!response?.data) {
    throw new Error('Could not update user');
  }
  return normalizeUser(response.data);
};

export const deleteUser = async (id) => {
  const response = await client.delete(`/${id}`);
  if (response.status !== 200 && response.status !== 204) {
    throw new Error('Could not delete user');
  }
  return true;
};
