import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import ThemeToggle from './ThemeToggle';
import '../../styles/components.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const mainMenu = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Réservation', href: '/reservation' },
    { label: 'Galerie', href: '/galerie' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];
  
  const servicesMenu = [
    { label: '⚽ Terrain', href: '/terrain' },
    { label: '🏋️ Fitness', href: '/fitness' },
    { label: '🏊 Piscine', href: '/piscine' },
    { label: '🎾 Tennis', href: '/tennis' },
    { label: '🏀 Basket', href: '/basket' },
    { label: '🎉 Salle fêtes', href: '/salle-fetes' },
    { label: '🍽️ Restaurant', href: '/restaurant' },
  ];
  
  const userMenu = [
    { label: 'Mon compte', href: '/dashboard', icon: '👤' },
    { label: 'Mes réservations', href: '/dashboard?tab=reservations', icon: '📅' },
    { label: 'Connexion', href: '/login', icon: '🔐' },
    { label: 'Inscription', href: '/register', icon: '✍️' },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/" className="logo-link" onClick={closeMenu}>
              <h1>🏟️ Elite Sports</h1>
              <span className="tagline">Le meilleur complexe sportif & loisirs</span>
            </Link>
          </div>
          
          {/* Menu Desktop */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {mainMenu.map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.href} 
                    className="nav-link"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              
              {/* Menu déroulant Services */}
              <li className="dropdown">
                <span className="nav-link dropdown-toggle">
                  Services ▾
                </span>
                <div className="dropdown-menu">
                  {servicesMenu.map((service, index) => (
                    <Link 
                      key={index}
                      to={service.href} 
                      className="dropdown-item"
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </li>
            </ul>
          </nav>
          
          {/* Header Actions */}
          <div className="header-actions">
            <ThemeToggle />
            
            {/* Menu déroulant utilisateur */}
            <div className="user-dropdown">
              <button className="user-toggle">
                <span className="user-icon">👤</span>
              </button>
              <div className="dropdown-menu user-menu">
                {userMenu.map((item, index) => (
                  <Link 
                    key={index}
                    to={item.href} 
                    className="dropdown-item"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <span className="item-icon">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Bouton Réserver */}
            <Link to="/reservation">
              <Button variant="primary" size="small">
                Réserver
              </Button>
            </Link>
            
            {/* Menu Mobile Toggle */}
            <button 
              className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label="Menu"
              aria-expanded={isMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
        
        {/* Menu Mobile */}
        <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list-mobile">
            {mainMenu.map((item, index) => (
              <li key={index}>
                <Link 
                  to={item.href} 
                  className="nav-link-mobile"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            
            <li className="mobile-submenu">
              <span className="submenu-title">Services</span>
              <ul className="submenu-list">
                {servicesMenu.map((service, index) => (
                  <li key={index}>
                    <Link 
                      to={service.href} 
                      className="submenu-item"
                      onClick={closeMenu}
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            
            <li className="mobile-submenu">
              <span className="submenu-title">Mon compte</span>
              <ul className="submenu-list">
                {userMenu.map((item, index) => (
                  <li key={index}>
                    <Link 
                      to={item.href} 
                      className="submenu-item"
                      onClick={closeMenu}
                    >
                      <span className="item-icon">{item.icon}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            
            {/* Actions supplémentaires dans le menu mobile */}
            <li className="mobile-actions">
              <ThemeToggle />
              <Link to="/reservation" onClick={closeMenu}>
                <Button variant="primary" size="small" fullWidth>
                  Réserver maintenant
                </Button>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;