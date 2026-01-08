import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import '../../styles/components.css';

const Hero = () => {
  const quickActions = [
    { icon: '⚽', label: 'Terrain', link: '/reservation?activity=terrain' },
    { icon: '🏋️', label: 'Salle de sport', link: '/reservation?activity=fitness' },
    { icon: '🏊', label: 'Piscine', link: '/reservation?activity=piscine' },
    { icon: '🎉', label: 'Salle de fêtes', link: '/contact?service=salle-fetes' },
    { icon: '🍽️', label: 'Restaurant', link: '/restaurant' },
  ];
  
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Elite Sports
            <span className="hero-subtitle">Le meilleur complexe sportif & loisirs</span>
          </h1>
          
          <p className="hero-description">
            Découvrez nos installations modernes : terrain synthétique, piscine olympique, 
            salle de sport haute technologie, salles de fêtes et restaurant.
          </p>
          
          <div className="hero-actions">
            <Link to="/reservation">
              <Button variant="primary" size="large">
                Réserver maintenant
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="large">
                Voir les services
              </Button>
            </Link>
          </div>
          
          {/* Actions rapides */}
          <div className="quick-actions">
            <h3>Accès rapide :</h3>
            <div className="quick-actions-grid">
              {quickActions.map((action, index) => (
                <Link 
                  key={index}
                  to={action.link}
                  className="quick-action-card"
                >
                  <span className="quick-action-icon">{action.icon}</span>
                  <span className="quick-action-label">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;