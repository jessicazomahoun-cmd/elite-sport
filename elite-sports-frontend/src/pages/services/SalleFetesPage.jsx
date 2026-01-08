import React from 'react';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const SalleFetesPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>🎉 Salle des Fêtes</h1>
          <p>Idéale pour vos événements spéciaux</p>
        </div>
        
        <div className="service-details">
          <div className="service-info">
            <div className="capacity-info">
              <div className="capacity-card">
                <h3>Capacité</h3>
                <p className="capacity-number">200</p>
                <p>personnes maximum</p>
              </div>
              <div className="capacity-card">
                <h3>Superficie</h3>
                <p className="capacity-number">300</p>
                <p>mètres carrés</p>
              </div>
              <div className="capacity-card">
                <h3>Parking</h3>
                <p className="capacity-number">50</p>
                <p>places voitures</p>
              </div>
            </div>
            
            <h2>Formules</h2>
            <div className="pricing-grid">
              <div className="price-card">
                <h3>Anniversaire</h3>
                <p className="price">150 000 <span className="currency">FCFA</span></p>
                <p>Jusqu'à 50 personnes</p>
                <ul className="price-features">
                  <li>✓ 4 heures de location</li>
                  <li>✓ Sonorisation basique</li>
                  <li>✓ Tables et chaises</li>
                  <li>✓ Décoration simple</li>
                </ul>
                <a href="/contact" className="btn btn-outline btn-full">
                  Demander devis
                </a>
              </div>
              
              <div className="price-card featured">
                <h3>Mariage</h3>
                <p className="price">500 000 <span className="currency">FCFA</span></p>
                <p>Jusqu'à 200 personnes</p>
                <ul className="price-features">
                  <li>✓ 8 heures de location</li>
                  <li>✓ Sonorisation pro</li>
                  <li>✓ Éclairage d'ambiance</li>
                  <li>✓ Service traiteur optionnel</li>
                  <li>✓ Coordination événementielle</li>
                </ul>
                <a href="/contact" className="btn btn-primary btn-full">
                  Demander devis
                </a>
              </div>
              
              <div className="price-card">
                <h3>Séminaire</h3>
                <p className="price">300 000 <span className="currency">FCFA</span></p>
                <p>Jusqu'à 100 personnes</p>
                <ul className="price-features">
                  <li>✓ Journée complète</li>
                  <li>✓ Écran projection</li>
                  <li>✓ WiFi haute vitesse</li>
                  <li>✓ Pauses café</li>
                  <li>✓ Restauration sur mesure</li>
                </ul>
                <a href="/contact" className="btn btn-outline btn-full">
                  Demander devis
                </a>
              </div>
            </div>
            
            <h2>Services inclus</h2>
            <div className="services-grid">
              <div className="service-item">
                <span className="service-icon">🎵</span>
                <h4>Sonorisation</h4>
                <p>Système pro avec micro sans fil</p>
              </div>
              <div className="service-item">
                <span className="service-icon">💡</span>
                <h4>Éclairage</h4>
                <p>LED RGB et projecteurs</p>
              </div>
              <div className="service-item">
                <span className="service-icon">🪑</span>
                <h4>Mobilier</h4>
                <p>Tables, chaises, estrade</p>
              </div>
              <div className="service-item">
                <span className="service-icon">🚗</span>
                <h4>Parking</h4>
                <p>Sécurisé et éclairé</p>
              </div>
            </div>
            
            <div className="service-cta">
              <Button variant="primary" size="large">
                📅 Voir disponibilités
              </Button>
              <Button variant="outline" size="large">
                📞 Visite guidée
              </Button>
            </div>
          </div>
          
          <div className="service-gallery">
            <img 
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&auto=format&fit=crop" 
              alt="Salle des fêtes Elite Sports" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SalleFetesPage;
