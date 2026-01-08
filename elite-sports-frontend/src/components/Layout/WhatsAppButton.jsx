import React from 'react';
import '../../styles/components.css';

const WhatsAppButton = () => {
  const phoneNumber = '+221701234567';
  const message = "Bonjour Elite Sports ! Je souhaite avoir des informations sur...";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  return (
    <a 
      href={whatsappUrl}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
    >
      <span className="whatsapp-icon">💬</span>
      <span className="whatsapp-text">Contact WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;