import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './UserDetails.css';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        if (!response.ok) {
          throw new Error('Пользователь не найден');
        }
        
        const data = await response.json();
        setUser(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  const handleBack = () => {
    navigate('/users');
  };

  if (loading) {
    return (
      <div className="user-details">
        <div className="user-details__container">
          <div className="user-details__loading">Загрузка...</div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="user-details">
        <div className="user-details__container">
          <div className="user-details__error">Ошибка: {error || 'Пользователь не найден'}</div>
          <button className="user-details__back-button" onClick={handleBack}>
            Вернуться к списку
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="user-details">
      <div className="user-details__container">
        <button className="user-details__back-button" onClick={handleBack}>
          ← Вернуться к списку
        </button>
        
        <div className="user-details__card">
          <h1 className="user-details__title">Информация о пользователе</h1>
          
          <div className="user-details__content">
            <div className="user-details__field">
              <span className="user-details__label">ID:</span>
              <span className="user-details__value">{user.id}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Имя:</span>
              <span className="user-details__value">{user.name}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Username:</span>
              <span className="user-details__value">{user.username}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Email:</span>
              <span className="user-details__value">{user.email}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Телефон:</span>
              <span className="user-details__value">{user.phone}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Веб-сайт:</span>
              <span className="user-details__value">{user.website}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Компания:</span>
              <span className="user-details__value">{user.company?.name || 'Не указано'}</span>
            </div>
            
            <div className="user-details__field">
              <span className="user-details__label">Город:</span>
              <span className="user-details__value">{user.address?.city || 'Не указано'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
