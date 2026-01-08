import React from 'react';
import '../../styles/components.css';

// Garder Card comme export par défaut
const Card = ({ children, className = '', hover = false }) => {
  const cardClass = `card ${hover ? 'card-hover' : ''} ${className}`;
  
  return (
    <div className={cardClass}>
      {children}
    </div>
  );
};

// Exports nommés pour les sous-composants
export const CardImage = ({ src, alt, className = '' }) => (
  <div className={`card-image ${className}`}>
    <img src={src} alt={alt} />
  </div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`card-body ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`card-title ${className}`}>
    {children}
  </h3>
);

export const CardText = ({ children, className = '' }) => (
  <p className={`card-text ${className}`}>
    {children}
  </p>
);

// Export par défaut pour Card
export default Card;