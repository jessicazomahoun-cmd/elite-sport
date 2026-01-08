import React from 'react';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const FitnessPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>🏋️ Salle de Sport & Fitness</h1>
          <p>Matériel moderne et coaching personnalisé</p>
        </div>
        
        <div className="service-details">
          <div className="service-info">
            <h2>Nos équipements</h2>
            <div className="equipment-grid">
              <div className="equipment-card">
                <span className="equipment-icon">💪</span>
                <h3>Musculation</h3>
                <p>Matériel Technogym, poids libres, machines guidées</p>
              </div>
              <div className="equipment-card">
                <span className="equipment-icon">🏃</span>
                <h3>Cardio</h3>
                <p>Tapis, vélos, elliptiques, rameurs, steppers</p>
              </div>
              <div className="equipment-card">
                <span className="equipment-icon">🧘</span>
                <h3>Functional</h3>
                <p>TRX, kettlebells, médecine-balls, cordes</p>
              </div>
            </div>
            
            <h2>Abonnements</h2>
            <div className="pricing-grid">
              <div className="price-card">
                <h3>1 Mois</h3>
                <p className="price">25 000 <span className="currency">FCFA</span></p>
                <p>Accès illimité</p>
                <ul className="price-features">
                  <li>✓ Accès à tous les équipements</li>
                  <li>✓ Douches et casiers</li>
                  <li>✓ Eau et serviettes</li>
                </ul>
                <a href="/reservation" className="btn btn-outline btn-full">
                  S'inscrire
                </a>
              </div>
              
              <div className="price-card featured">
                <h3>3 Mois</h3>
                <p className="price">65 000 <span className="currency">FCFA</span></p>
                <p>Économisez 10 000 FCFA</p>
                <ul className="price-features">
                  <li>✓ Tout inclus 1 mois</li>
                  <li>✓ 1 cours collectif offert</li>
                  <li>✓ Coaching découverte</li>
                  <li>✓ Invité 1 journée</li>
                </ul>
                <a href="/reservation" className="btn btn-primary btn-full">
                  S'inscrire
                </a>
              </div>
              
              <div className="price-card">
                <h3>12 Mois</h3>
                <p className="price">220 000 <span className="currency">FCFA</span></p>
                <p>Économisez 80 000 FCFA</p>
                <ul className="price-features">
                  <li>✓ Tout inclus 3 mois</li>
                  <li>✓ Gel de 2 mois</li>
                  <li>✓ Accès piscine</li>
                  <li>✓ Réductions restaurant</li>
                </ul>
                <a href="/reservation" className="btn btn-outline btn-full">
                  S'inscrire
                </a>
              </div>
            </div>
            
            <h2>Cours collectifs</h2>
            <div className="classes-schedule">
              <div className="class-card">
                <h3>Zumba</h3>
                <p>Lun, Mer, Ven - 18h30</p>
                <span className="class-price">5 000 FCFA</span>
              </div>
              <div className="class-card">
                <h3>Yoga</h3>
                <p>Mar, Jeu, Sam - 7h30</p>
                <span className="class-price">5 000 FCFA</span>
              </div>
              <div className="class-card">
                <h3>Cross Training</h3>
                <p>Lun à Ven - 12h30 & 19h</p>
                <span className="class-price">6 000 FCFA</span>
              </div>
            </div>
            
            <div className="service-cta">
              <Button variant="primary" size="large">
                🗓️ Voir planning complet
              </Button>
              <Button variant="outline" size="large">
                👥 Essai gratuit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FitnessPage;