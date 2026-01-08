import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const TennisPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>🎾 Tennis</h1>
          <p className="subtitle">Courts en terre battue et quick - Matériel de location disponible</p>
        </div>

        <div className="service-content">
          <div className="service-overview">
            <h2>Nos installations tennis</h2>
            <div className="features-grid">
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <h3>4 Courts couverts</h3>
                <p>Surface terre battue (2 courts) et quick (2 courts)</p>
              </div>
              <div className="feature">
                <span className="feature-icon">💡</span>
                <h3>Éclairage professionnel</h3>
                <p>Matchs nocturnes jusqu'à 22h</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🎽</span>
                <h3>Location matériel</h3>
                <p>Raquettes, balles, chaussures disponibles</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🚿</span>
                <h3>Vestiaires complets</h3>
                <p>Avec douches, casiers et espace détente</p>
              </div>
            </div>
          </div>

          <div className="pricing-section">
            <h2>Tarifs</h2>
            <div className="pricing-cards">
              <div className="price-card">
                <h3>Heure Standard</h3>
                <div className="price">25 000 <span className="currency">FCFA</span></div>
                <p>Par court / Par heure</p>
                <ul className="price-features">
                  <li>✓ 8h - 18h</li>
                  <li>✓ Location raquette incluse</li>
                  <li>✓ 3 balles neuves</li>
                </ul>
                <Link to="/reservation" className="btn btn-primary">Réserver</Link>
              </div>
              
              <div className="price-card featured">
                <div className="popular-badge">Populaire</div>
                <h3>Carnet 10 heures</h3>
                <div className="price">200 000 <span className="currency">FCFA</span></div>
                <p>Économisez 50 000 FCFA</p>
                <ul className="price-features">
                  <li>✓ 10 heures au choix</li>
                  <li>✓ Valable 3 mois</li>
                  <li>✓ Invité gratuit 1 fois</li>
                  <li>✓ Réservation prioritaire</li>
                </ul>
                <Link to="/reservation" className="btn btn-primary">Acheter</Link>
              </div>
              
              <div className="price-card">
                <h3>Cours particuliers</h3>
                <div className="price">15 000 <span className="currency">FCFA</span></div>
                <p>Par séance d'1h</p>
                <ul className="price-features">
                  <li>✓ Coach diplômé</li>
                  <li>✓ Matériel fourni</li>
                  <li>✓ Programme personnalisé</li>
                </ul>
                <Link to="/contact" className="btn btn-outline">Demander info</Link>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <h2>Prêt à jouer ?</h2>
            <p>Réservez votre court en ligne ou contactez-nous pour plus d'informations.</p>
            <div className="cta-buttons">
              <Link to="/reservation" className="btn btn-primary btn-large">
                🎾 Réserver un court
              </Link>
              <Link to="/contact" className="btn btn-outline btn-large">
                📞 Nous appeler
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TennisPage;