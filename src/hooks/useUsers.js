import { useCallback, useEffect, useState } from 'react';
import * as userService from '../api/userService.js';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const fetchedUsers = await userService.getUsers();
      setUsers(fetchedUsers);
    } catch (fetchError) {
      setError(fetchError.message || 'Could not fetch users.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const addUser = async (userData) => {
    const created = await userService.createUser(userData);
    setUsers((prev) => [{ ...created, id: created.id || Date.now() }, ...prev]);
    return created;
  };

  const updateUser = async (id, userData) => {
    const updated = await userService.updateUser(id, userData);
    setUsers((prev) => prev.map((user) => (user.id === id ? updated : user)));
    return updated;
  };

  const deleteUser = async (id) => {
    await userService.deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
    return true;
  };

  return {
    users,
    loading,
    error,
    fetchUsers: loadUsers,
    addUser,
    updateUser,
    deleteUser
  };
};
