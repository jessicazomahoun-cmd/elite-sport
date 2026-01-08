import React from 'react';
import Button from '../../components/common/Button';
import '../../styles/components.css';

const TerrainPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="service-header">
          <h1>⚽ Terrain Synthétique</h1>
          <p>Terrain de football 5/7 aux normes internationales</p>
        </div>
        
        <div className="service-details">
          <div className="service-info">
            <div className="service-highlights">
              <div className="highlight">
                <span className="highlight-icon">⚡</span>
                <div>
                  <h3>Surface Premium</h3>
                  <p>Syntétique dernière génération, amorti optimal</p>
                </div>
              </div>
              <div className="highlight">
                <span className="highlight-icon">💡</span>
                <div>
                  <h3>Éclairage LED</h3>
                  <p>Matchs nocturnes sous éclairage professionnel</p>
                </div>
              </div>
              <div className="highlight">
                <span className="highlight-icon">🚿</span>
                <div>
                  <h3>Vestiaires Complets</h3>
                  <p>Avec douches, casiers et espace détente</p>
                </div>
              </div>
            </div>
            
            <h2>Caractéristiques</h2>
            <ul className="features-list">
              <li>✓ Dimensions: 40m x 20m (football 5/7)</li>
              <li>✓ Surface: Synthétique 3ème génération</li>
              <li>✓ Éclairage: 8 projecteurs LED 2000 lux</li>
              <li>✓ Capacité: Jusqu'à 14 joueurs</li>
              <li>✓ Vestiaires: 2 avec douches et sanitaires</li>
              <li>✓ Arbitre: Disponible sur réservation</li>
              <li>✓ Équipement: Ballons et chasubles fournis</li>
            </ul>
            
            <h2>Tarifs</h2>
            <div className="pricing-grid">
              <div className="price-card">
                <div className="price-header">
                  <h3>Heure Standard</h3>
                  <div className="price-badge">Populaire</div>
                </div>
                <p className="price">35 000 <span className="currency">FCFA</span></p>
                <p className="price-period">8h - 18h</p>
                <ul className="price-features">
                  <li>✓ 1 heure de jeu</li>
                  <li>✓ Ballons fournis</li>
                  <li>✓ Accès vestiaires</li>
                </ul>
                <a href="/reservation" className="btn btn-primary btn-full">
                  Réserver
                </a>
              </div>
              
              <div className="price-card featured">
                <div className="price-header">
                  <h3>Forfait Soirée</h3>
                  <div className="price-badge">Économique</div>
                </div>
                <p className="price">70 000 <span className="currency">FCFA</span></p>
                <p className="price-period">18h - 22h (2h)</p>
                <ul className="price-features">
                  <li>✓ 2 heures de jeu</li>
                  <li>✓ Éclairage nocturne inclus</li>
                  <li>✓ Arbitre optionnel</li>
                  <li>✓ Boissons offertes</li>
                </ul>
                <a href="/reservation" className="btn btn-primary btn-full">
                  Réserver
                </a>
              </div>
              
              <div className="price-card">
                <div className="price-header">
                  <h3>Carnet 10 Heures</h3>
                  <div className="price-badge">Fidélité</div>
                </div>
                <p className="price">300 000 <span className="currency">FCFA</span></p>
                <p className="price-period">Valable 3 mois</p>
                <ul className="price-features">
                  <li>✓ 10 heures au choix</li>
                  <li>✓ 1 heure offerte</li>
                  <li>✓ Réservation prioritaire</li>
                  <li>✓ Réduction sur l'arbitre</li>
                </ul>
                <a href="/reservation" className="btn btn-outline btn-full">
                  Réserver
                </a>
              </div>
            </div>
            
            <div className="service-cta">
              <Button variant="primary" size="large">
                📅 Voir les disponibilités
              </Button>
              <Button variant="outline" size="large">
                📞 Nous appeler
              </Button>
            </div>
          </div>
          
          <div className="service-gallery">
            <div className="main-image">
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop" 
                alt="Terrain de football Elite Sports" 
              />
            </div>
            <div className="gallery-grid">
              <img 
                src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&auto=format&fit=crop" 
                alt="Match nocturne" 
              />
              <img 
                src="https://images.unsplash.com/photo-1577223625818-75bc1f2ac0e5?w=400&auto=format&fit=crop" 
                alt="Vestiaires modernes" 
              />
              <img 
                src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&auto=format&fit=crop" 
                alt="Tournoi en cours" 
              />
              <img 
                src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=400&auto=format&fit=crop" 
                alt="Éclairage LED" 
              />
            </div>
          </div>
        </div>
        
        {/* Section Règlement */}
        <div className="rules-section">
          <h2>Règlement du terrain</h2>
          <div className="rules-grid">
            <div className="rule-card">
              <h3>🕒 Horaires</h3>
              <p>Réservations par créneaux d'1 heure minimum</p>
              <ul>
                <li>• Arriver 15 minutes avant</li>
                <li>• Respecter l'horaire de fin</li>
                <li>• Dépassement facturé</li>
              </ul>
            </div>
            <div className="rule-card">
              <h3>👟 Équipement</h3>
              <p>Chaussures adaptées obligatoires</p>
              <ul>
                <li>• Crampons moulés autorisés</li>
                <li>• Pas de crampons vissés</li>
                <li>• Protège-tibias recommandés</li>
              </ul>
            </div>
            <div className="rule-card">
              <h3>📋 Règles de jeu</h3>
              <p>Fair-play et sécurité avant tout</p>
              <ul>
                <li>• Pas de tacles dangereux</li>
                <li>• Respect de l'adversaire</li>
                <li>• Arbitre en cas de litige</li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* FAQ */}
        <div className="faq-section">
          <h2>Questions fréquentes</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Peut-on réserver pour un tournoi ?</h3>
              <p>Oui, nous organisons des tournois sur demande. Contactez-nous pour les modalités.</p>
            </div>
            <div className="faq-item">
              <h3>Y a-t-il un arbitre disponible ?</h3>
              <p>Oui, un arbitre certifié est disponible pour 5 000 FCFA supplémentaire par match.</p>
            </div>
            <div className="faq-item">
              <h3>Peut-on annuler une réservation ?</h3>
              <p>Oui, jusqu'à 24h avant sans frais. Après, 50% du montant est retenu.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerrainPage;