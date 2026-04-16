import React, { useState } from 'react';
import { UserStore } from '../utils/UserStore';
import type { User } from '../interfaces/User';

const Home: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const store = new UserStore();

  const handleList = () => {
    const list = store.list();
    setUsers(list);
  };

  const handleCreate = () => {
    store.create({ username: 'newuser', password: 'pass', name: 'New User' });
    handleList(); // refresh
  };

  return (
    <div>
      <h2>Welcome to Home</h2>
      <p>You are logged in successfully!</p>
      <button onClick={handleList}>List Users</button>
      <button onClick={handleCreate}>Create User</button>
      <ul>
        {users.map((user, index) => (
          <li key={index}>{user.name} - {user.username} - {user.role} - {user.createdAt}</li>
        ))}
      </ul>
    </div>
  );
};

export default Home;