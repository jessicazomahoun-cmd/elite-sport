import React from 'react';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const PiscinePage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>🏊 Piscine</h1>
          <p>Bassin semi-olympique et cours de natation</p>
        </div>
        
        <div className="service-details">
          <div className="service-info">
            <h2>Caractéristiques</h2>
            <ul className="features-list">
              <li>✓ Bassin de 25 mètres</li>
              <li>✓ 6 couloirs de nage</li>
              <li>✓ Profondeur: 1.2m à 2m</li>
              <li>✓ Eau chauffée à 28°C</li>
              <li>✓ Système de filtration UV</li>
              <li>✓ Vestiaires avec casiers</li>
              <li>✓ Espace détente avec transats</li>
            </ul>
            
            <h2>Horaires</h2>
            <div className="schedule-grid">
              <div className="schedule-card">
                <h3>Adultes</h3>
                <ul>
                  <li>• 6h-8h : Nage matinale</li>
                  <li>• 12h-14h : Pause déjeuner</li>
                  <li>• 18h-22h : Soirée</li>
                </ul>
              </div>
              <div className="schedule-card">
                <h3>Familles</h3>
                <ul>
                  <li>• 8h-12h : Matinée</li>
                  <li>• 14h-18h : Après-midi</li>
                  <li>• WE : 9h-19h</li>
                </ul>
              </div>
              <div className="schedule-card">
                <h3>Cours</h3>
                <ul>
                  <li>• Enfants : Mer & Sam</li>
                  <li>• Adultes : Mar & Jeu</li>
                  <li>• Aquagym : Lun & Ven</li>
                </ul>
              </div>
            </div>
            
            <h2>Tarifs</h2>
            <div className="pricing-grid">
              <div className="price-card">
                <h3>Entrée journée</h3>
                <p className="price">3 000 <span className="currency">FCFA</span></p>
                <p>Par personne</p>
                <ul className="price-features">
                  <li>✓ Accès journée</li>
                  <li>✓ Casier sécurisé</li>
                  <li>✓ Douche chaude</li>
                </ul>
                <a href="/reservation" className="btn btn-outline btn-full">
                  Réserver
                </a>
              </div>
              
              <div className="price-card featured">
                <h3>Carte 10 entrées</h3>
                <p className="price">25 000 <span className="currency">FCFA</span></p>
                <p>Économisez 5 000 FCFA</p>
                <ul className="price-features">
                  <li>✓ 10 entrées</li>
                  <li>✓ Valable 6 mois</li>
                  <li>✓ Transférable</li>
                  <li>✓ Invité 1 entrée</li>
                </ul>
                <a href="/reservation" className="btn btn-primary btn-full">
                  Acheter
                </a>
              </div>
              
              <div className="price-card">
                <h3>Cours particulier</h3>
                <p className="price">15 000 <span className="currency">FCFA</span></p>
                <p>Par séance d'1h</p>
                <ul className="price-features">
                  <li>✓ Coach diplômé</li>
                  <li>✓ Programme personnalisé</li>
                  <li>✓ Suivi progression</li>
                </ul>
                <a href="/contact" className="btn btn-outline btn-full">
                  Demander
                </a>
              </div>
            </div>
            
            <div className="service-cta">
              <Button variant="primary" size="large">
                🏊 Réserver un créneau
              </Button>
              <Button variant="outline" size="large">
                📋 Voir les cours
              </Button>
            </div>
          </div>
          
          <div className="service-gallery">
            <img 
              src="https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&auto=format&fit=crop" 
              alt="Piscine Elite Sports" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PiscinePage;