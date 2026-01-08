import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/components.css';

const Footer = () => {
  const quickLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/about' },
    { label: 'Tous les services', href: '/services' },
    { label: 'Réservation', href: '/reservation' },
    { label: 'Galerie photos', href: '/galerie' },
    { label: 'Blog & Actualités', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];
  
  const servicesLinks = [
    { label: '⚽ Terrain synthétique', href: '/terrain' },
    { label: '🏋️ Salle de sport', href: '/fitness' },
    { label: '🏊 Piscine', href: '/piscine' },
    { label: '🎾 Tennis', href: '/tennis' },
    { label: '🏀 Basket', href: '/basket' },
    { label: '🎉 Salle des fêtes', href: '/salle-fetes' },
    { label: '🍽️ Restaurant & Bar', href: '/restaurant' },
  ];
  
  const legalLinks = [
    { label: 'Conditions Générales', href: '/cgv' },
    { label: 'Politique de confidentialité', href: '/privacy' },
    { label: 'Mentions légales', href: '/legal' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Partenaires', href: '/partenaires' },
    { label: 'Carrières', href: '/carrieres' },
  ];
  
  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: 'https://facebook.com/elitesportsci' },
    { icon: '📷', name: 'Instagram', url: 'https://instagram.com/elitesportsci' },
    { icon: '🎵', name: 'TikTok', url: 'https://tiktok.com/@elitesportsci' },
    { icon: '📹', name: 'YouTube', url: 'https://youtube.com/@elitesportsci' },
    { icon: '💼', name: 'LinkedIn', url: 'https://linkedin.com/company/elitesports' },
  ];
  
  const contactInfo = [
    { icon: '📍', text: 'Godomey, la von en face du cimétière' },
    { icon: '📞', text: '+229 27 22 44 55 66', link: 'tel:+2252722445566' },
    { icon: '📱', text: '+229 07 07 77 88 99', link: 'https://wa.me/2250707778899' },
    { icon: '✉️', text: 'contact@elitesports.ci', link: 'mailto:contact@elitesports.ci' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Colonne 1: Description et contact */}
          <div className="footer-col">
            <div className="footer-logo">
              <h3>🏟️ Elite Sports</h3>
              <p className="footer-tagline">Le complexe sportif d'exception</p>
            </div>
            
            <p className="footer-description">
              Installations modernes, coaching professionnel, ambiance conviviale. 
              Rejoignez notre communauté sportive !
            </p>
            
            <div className="footer-contact">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <span className="contact-icon">{info.icon}</span>
                  {info.link ? (
                    <a href={info.link} target={info.link.startsWith('http') ? '_blank' : '_self'} 
                       rel="noopener noreferrer" className="contact-link">
                      {info.text}
                    </a>
                  ) : (
                    <span>{info.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Colonne 2: Liens rapides */}
          <div className="footer-col">
            <h4 className="footer-subtitle">Navigation</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Colonne 3: Services */}
          <div className="footer-col">
            <h4 className="footer-subtitle">Nos services</h4>
            <ul className="footer-links">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Colonne 4: Infos pratiques */}
          <div className="footer-col">
            <h4 className="footer-subtitle">Infos pratiques</h4>
            <div className="hours-info">
              <p><strong>Horaires d'ouverture :</strong></p>
              <p>Lun-Ven: 6h-23h</p>
              <p>Samedi: 7h-00h</p>
              <p>Dimanche: 8h-22h</p>
            </div>
            
            <div className="social-section">
              <p><strong>Suivez-nous :</strong></p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.name}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="legal-links">
              {legalLinks.map((link, index) => (
                <Link key={index} to={link.href} className="legal-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Newsletter */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h4>📧 Restez informé</h4>
            <p>Recevez nos offres spéciales et actualités</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Votre email" required />
              <button type="submit" className="btn btn-primary">S'abonner</button>
            </form>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Elite Sports Complex. Tous droits réservés.</p>
          <p>
            Conçu avec ❤️ pour la communauté sportive Béninoise | 
            <Link to="/admin" className="admin-link"> Administration</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;