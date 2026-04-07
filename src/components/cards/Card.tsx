import React from 'react';
import './Card.css';

export interface CardProps {
  title: string;
  description?: string;
  footer?: React.ReactNode;
  image?: string;
  variant?: 'default' | 'outlined' | 'elevated';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  footer,
  image,
  variant = 'default',
  onClick,
}) => {
  return (
    <div
      className={`card card--${variant} ${onClick ? 'card--clickable' : ''}`}
      onClick={onClick}
    >
      {image && (
        <div className="card__image">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="card__content">
        <h3 className="card__title">{title}</h3>
        {description && (
          <p className="card__description">{description}</p>
        )}
      </div>
      {footer && (
        <div className="card__footer">
          {footer}
        </div>
      )}
    </div>
  );
};
