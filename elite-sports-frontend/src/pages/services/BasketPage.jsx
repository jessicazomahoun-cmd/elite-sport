import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const BasketPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>🏀 Basket</h1>
          <p className="subtitle">Terrain couvert aux normes FIBA - Compétitions et entraînements</p>
        </div>

        <div className="service-content">
          <div className="service-overview">
            <h2>Terrain de basket professionnel</h2>
            <div className="court-specs">
              <div className="spec">
                <strong>Dimensions :</strong>
                <span>28m x 15m (normes FIBA)</span>
              </div>
              <div className="spec">
                <strong>Surface :</strong>
                <span>Parquet professionnel</span>
              </div>
              <div className="spec">
                <strong>Éclairage :</strong>
                <span>LED 1500 lux</span>
              </div>
              <div className="spec">
                <strong>Capacité :</strong>
                <span>200 places assises</span>
              </div>
              <div className="spec">
                <strong>Panneaux :</strong>
                <span>Transparents avec amortisseurs</span>
              </div>
            </div>
          </div>

          <div className="usage-options">
            <h2>Utilisations possibles</h2>
            <div className="options-grid">
              <div className="option-card">
                <h3>🏆 Compétitions</h3>
                <p>Organisation de tournois et matchs officiels</p>
                <Link to="/contact" className="btn btn-outline">Organiser</Link>
              </div>
              <div className="option-card">
                <h3>👥 Entraînements</h3>
                <p>Pour clubs, écoles et équipes</p>
                <Link to="/reservation" className="btn btn-outline">Réserver</Link>
              </div>
              <div className="option-card">
                <h3>🎯 Loisirs</h3>
                <p>Matchs entre amis, 5 contre 5</p>
                <Link to="/reservation" className="btn btn-outline">Jouer</Link>
              </div>
              <div className="option-card">
                <h3>📅 Événements</h3>
                <p>Démonstrations, initiations, journées portes ouvertes</p>
                <Link to="/contact" className="btn btn-outline">Programmer</Link>
              </div>
            </div>
          </div>

          <div className="pricing-section">
            <h2>Tarifs location</h2>
            <div className="pricing-table">
              <table>
                <thead>
                  <tr>
                    <th>Créneau</th>
                    <th>Prix/heure</th>
                    <th>Conditions</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>⏰ Heure standard (8h-18h)</td>
                    <td><strong>20 000 FCFA</strong></td>
                    <td>Jusqu'à 10 joueurs</td>
                    <td><Link to="/reservation" className="btn btn-small">Réserver</Link></td>
                  </tr>
                  <tr>
                    <td>🌙 Heure nocturne (18h-22h)</td>
                    <td><strong>25 000 FCFA</strong></td>
                    <td>Éclairage inclus</td>
                    <td><Link to="/reservation" className="btn btn-small">Réserver</Link></td>
                  </tr>
                  <tr>
                    <td>📅 Forfait journée</td>
                    <td><strong>100 000 FCFA</strong></td>
                    <td>8 heures (9h-17h)</td>
                    <td><Link to="/reservation" className="btn btn-small">Réserver</Link></td>
                  </tr>
                  <tr>
                    <td>👥 Abonnement mensuel</td>
                    <td><strong>300 000 FCFA</strong></td>
                    <td>20 heures par mois</td>
                    <td><Link to="/contact" className="btn btn-small">Demander</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="equipment-section">
            <h2>Équipement disponible</h2>
            <div className="equipment-list">
              <div className="equipment-item">
                <span className="item-icon">🏀</span>
                <div>
                  <h4>Ballons officiels</h4>
                  <p>Taille 7 (homme) et 6 (femme)</p>
                </div>
              </div>
              <div className="equipment-item">
                <span className="item-icon">👕</span>
                <div>
                  <h4>Chasubles</h4>
                  <p>2 jeux de couleurs différentes</p>
                </div>
              </div>
              <div className="equipment-item">
                <span className="item-icon">📊</span>
                <div>
                  <h4>Table de marque</h4>
                  <p>Électronique avec chronomètre</p>
                </div>
              </div>
              <div className="equipment-item">
                <span className="item-icon">🎙️</span>
                <div>
                  <h4>Sonorisation</h4>
                  <p>Système annonces et musique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <div className="cta-card">
              <h2>Organiser un tournoi ?</h2>
              <p>Nous disposons de l'infrastructure pour accueillir vos compétitions.</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn btn-primary btn-large">
                  📋 Demander un devis
                </Link>
                <a href="tel:+2252722445566" className="btn btn-outline btn-large">
                  📞 Appeler maintenant
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BasketPage;