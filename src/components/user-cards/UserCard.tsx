import React from 'react';
import { User } from '../../models/User';
import './UserCard.css';

export interface UserCardProps {
  user: User;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  const getRoleBadgeColor = (role: User['role']) => {
    switch (role) {
      case 'admin':
        return '#d32f2f';
      case 'user':
        return '#1976d2';
      case 'guest':
        return '#757575';
      default:
        return '#757575';
    }
  };

  return (
    <div className="user-card">
      <div className="user-card__avatar">
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} />
        ) : (
          <div className="user-card__avatar-placeholder">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="user-card__info">
        <h3 className="user-card__name">{user.name}</h3>
        <p className="user-card__email">{user.email}</p>
        <span
          className="user-card__role-badge"
          style={{ backgroundColor: getRoleBadgeColor(user.role) }}
        >
          {user.role}
        </span>
      </div>
      {(onEdit || onDelete) && (
        <div className="user-card__actions">
          {onEdit && (
            <button className="user-card__button user-card__button--edit" onClick={onEdit}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="user-card__button user-card__button--delete" onClick={onDelete}>
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};
