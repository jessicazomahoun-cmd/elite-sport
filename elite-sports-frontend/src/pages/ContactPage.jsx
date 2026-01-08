import React, { useState } from 'react';
import Button from '../components/common/Button';
import '../styles/components.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire envoyé:', formData);
    alert('Message envoyé avec succès !');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    { 
      icon: '📍', 
      title: 'Adresse', 
      info: 'Godomey, la von en face du cimétière', 
      action: 'Voir sur la carte',
      onClick: () => window.open('https://www.google.com/maps/place/%C3%89lite+Sport+Godomey/@6.3854172,2.321999,17z/data=!3m1!4b1!4m6!3m5!1s0x102357f396f26143:0xb717d39b9c55c752!8m2!3d6.3854119!4d2.3268699!16s%2Fg%2F11sylr6p3h?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D', '_blank', 'noopener,noreferrer')
    },
    { 
      icon: '📞', 
      title: 'Téléphone', 
      info: '+229 27 22 44 55 66', 
      action: 'Appeler maintenant',
      onClick: () => window.location.href = 'tel:+2252722445566'
    },
    { 
      icon: '📱', 
      title: 'WhatsApp', 
      info: '+229 07 07 77 88 99', 
      action: 'Envoyer message',
      onClick: () => window.open('https://wa.me/2250707778899?text=Bonjour%20Elite%20Sports%20!', '_blank', 'noopener,noreferrer')
    },
    { 
      icon: '✉️', 
      title: 'Email', 
      info: 'contact@elitesports.ci', 
      action: 'Envoyer email',
      onClick: () => window.location.href = 'mailto:contact@elitesports.ci?subject=Demande%20d\'information'
    },
  ];

  const hours = [
    { day: 'Lundi - Vendredi', time: '06h00 - 23h00' },
    { day: 'Samedi', time: '07h00 - 00h00' },
    { day: 'Dimanche', time: '08h00 - 22h00' },
    { day: 'Jours fériés', time: '09h00 - 20h00' },
  ];

  const socialLinks = [
    { 
      icon: '📘', 
      label: 'Facebook', 
      url: 'https://facebook.com/elitesportsci',
      className: 'facebook' 
    },
    { 
      icon: '📷', 
      label: 'Instagram', 
      url: 'https://instagram.com/elitesportsci',
      className: 'instagram' 
    },
    { 
      icon: '🎵', 
      label: 'TikTok', 
      url: 'https://tiktok.com/@elitesportsci',
      className: 'tiktok' 
    },
  ];

  const handleMapClick = () => {
    window.open('https://www.google.com/maps/place/%C3%89lite+Sport+Godomey/@6.3854119,2.3268699,17z/data=!3m1!4b1!4m6!3m5!1s0x102357f396f26143:0xb717d39b9c55c752!8m2!3d6.3854119!4d2.3268699!16s%2Fg%2F11sylr6p3h?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Contactez-nous</h2>
          <p>Nous sommes à votre écoute 7j/7</p>
        </div>

        <div className="contact-grid">
          {/* Colonne 1: Informations de contact */}
          <div className="contact-info">
            <h3>Informations de contact</h3>
            <div className="contact-cards">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.info}</p>
                    <button 
                      className="contact-action"
                      onClick={item.onClick}
                      aria-label={item.action}
                    >
                      {item.action}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Horaires */}
            <div className="hours-section">
              <h3>Horaires d'ouverture</h3>
              <div className="hours-list">
                {hours.map((hour, index) => (
                  <div key={index} className="hour-item">
                    <span>{hour.day}</span>
                    <span className="hour-time">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="social-section">
              <h3>Suivez-nous</h3>
              <div className="social-buttons">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className={`social-btn ${social.className}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Suivez-nous sur ${social.label}`}
                  >
                    {social.icon} {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne 2: Formulaire de contact */}
          <div className="contact-form-container">
            <h3>Envoyez-nous un message</h3>
            <p>Remplissez le formulaire ci-dessous, nous vous répondrons sous 24h.</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+229 00 00 00 00"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Sujet *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="reservation">Réservation</option>
                    <option value="information">Demande d'information</option>
                    <option value="partnership">Partenariat</option>
                    <option value="complaint">Réclamation</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Votre message..."
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="large" fullWidth>
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>

        {/* Carte Google Maps */}
        <div className="map-section">
          <h3>Notre localisation</h3>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-overlay">
                <h4>Elite Sports Complex</h4>
                <p>Godomey, la von en face du cimétière</p>
                <p>godomey, BENIN</p>
                <button 
                  className="btn btn-outline btn-small"
                  onClick={handleMapClick}
                  aria-label="Voir sur Google Maps"
                >
                  🗺️ Voir sur Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;