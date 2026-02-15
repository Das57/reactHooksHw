import React, { useState, useEffect } from 'react';
import UserCard from '../components/UserCard';
import './UsersPage.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки данных');
        }
        
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="users-page">
        <div className="users-page__container">
          <h1 className="users-page__title">Список пользователей</h1>
          <div className="users-page__loading">Загрузка...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-page">
        <div className="users-page__container">
          <h1 className="users-page__title">Список пользователей</h1>
          <div className="users-page__error">Ошибка: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="users-page__container">
        <h1 className="users-page__title">Список пользователей</h1>
        <div className="users-page__list">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
