import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserCard.css';

const UserCard = ({ user }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/users/${user.id}`);
  };

  return (
    <div className="user-card" onClick={handleClick}>
      <div className="user-card__content">
        <h2 className="user-card__name">{user.name}</h2>
        <p className="user-card__username">@{user.username}</p>
        <p className="user-card__email">{user.email}</p>
        <p className="user-card__phone">{user.phone}</p>
      </div>
      <button className="user-card__button">Подробнее</button>
    </div>
  );
};

export default UserCard;
