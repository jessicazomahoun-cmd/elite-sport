import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/components.css';

const RestaurantPage = () => {
  const menuCategories = [
    {
      name: '🍽️ Entrées',
      items: [
        { name: 'Salade César', price: '4 500', description: 'Laitue, poulet grillé, croûtons, parmesan' },
        { name: 'Bruschetta', price: '3 500', description: 'Tomates fraîches, basilic, huile d\'olive' },
        { name: 'Soupe du jour', price: '3 000', description: 'Selon arrivage marché' },
        { name: 'Plateau charcuterie', price: '6 500', description: 'Assortiment de charcuteries fines' }
      ]
    },
    {
      name: '🍖 Plats principaux',
      items: [
        { name: 'Poulet Yassa', price: '7 500', description: 'Poulet mariné, oignons, riz blanc' },
        { name: 'Poisson Braisé', price: '8 500', description: 'Capitaine ou tilapia, attiéké, alloco' },
        { name: 'Pizza Margherita', price: '6 000', description: 'Tomate, mozzarella, basilic frais' },
        { name: 'Burger Elite', price: '6 500', description: 'Steak 180g, cheddar, bacon, frites' },
        { name: 'Spaghetti Carbonara', price: '5 500', description: 'Pâtes fraîches, lardons, crème, parmesan' }
      ]
    },
    {
      name: '🥤 Boissons',
      items: [
        { name: 'Jus frais pressé', price: '2 000', description: 'Ananas, orange, bissap, gingembre' },
        { name: 'Cocktail maison', price: '4 500', description: 'Spécialité signature du bar' },
        { name: 'Bières locales', price: '2 500', description: 'Flag, Bock, Djêpka' },
        { name: 'Bières importées', price: '3 500', description: 'Heineken, Guinness, Corona' },
        { name: 'Eau plate/gazeuse', price: '1 000', description: '1,5L' }
      ]
    },
    {
      name: '🍰 Desserts',
      items: [
        { name: 'Tiramisu', price: '2 500', description: 'Classique italien' },
        { name: 'Fondant au chocolat', price: '2 800', description: 'Cœur coulant, glace vanille' },
        { name: 'Salade de fruits', price: '2 000', description: 'Fruits de saison' },
        { name: 'Crème brûlée', price: '3 000', description: 'Vanille de Madagascar' }
      ]
    }
  ];

  const specialOffers = [
    { day: 'Lundi', offer: 'Pizza + Boisson : 7 000 FCFA' },
    { day: 'Mardi', offer: 'Burger + Frites + Boisson : 8 000 FCFA' },
    { day: 'Mercredi', offer: 'Plat du jour à -20%' },
    { day: 'Jeudi', offer: 'Apéro offert avec toute commande' },
    { day: 'Vendredi', offer: 'Cocktail spécial -30%' },
    { day: 'Samedi', offer: 'Menu famille (4 pers) : 25 000 FCFA' },
    { day: 'Dimanche', offer: 'Brunch complet : 12 000 FCFA' }
  ];

  return (
    <section className="section">
      <div className="container">
        {/* En-tête */}
        <div className="service-header">
          <h1>🍽️ Restaurant & Bar Elite Sports</h1>
          <p className="subtitle">Détente et gastronomie après l'effort</p>
          <div className="restaurant-tags">
            <span className="tag">🕒 11h-23h</span>
            <span className="tag">🍹 Happy Hour 18h-20h</span>
            <span className="tag">📅 Réservation conseillée</span>
            <span className="tag">🚗 Parking gratuit</span>
          </div>
        </div>

        {/* Sections principales */}
        <div className="restaurant-sections">
          
          {/* Concept */}
          <div className="restaurant-concept">
            <h2>Notre concept</h2>
            <div className="concept-grid">
              <div className="concept-card">
                <span className="concept-icon">🏆</span>
                <h3>Excellence culinaire</h3>
                <p>Des produits frais, une cuisine créative et un service attentionné.</p>
              </div>
              <div className="concept-card">
                <span className="concept-icon">🌿</span>
                <h3>Ambiance détente</h3>
                <p>Décor moderne, terrasse ombragée et vue sur les terrains de sport.</p>
              </div>
              <div className="concept-card">
                <span className="concept-icon">👨‍👩‍👧‍👦</span>
                <h3>Convivialité</h3>
                <p>Lieu idéal pour les repas en famille, entre amis ou collègues.</p>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="menu-section">
            <h2>Notre carte</h2>
            <div className="menu-note">
              <p>🎯 <strong>Menu élaboré par notre chef</strong> - Produits locaux et de saison</p>
            </div>
            
            <div className="menu-categories">
              {menuCategories.map((category, catIndex) => (
                <div key={catIndex} className="menu-category">
                  <h3>{category.name}</h3>
                  <div className="menu-items">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="menu-item">
                        <div className="menu-item-header">
                          <div>
                            <h4>{item.name}</h4>
                            <p className="item-description">{item.description}</p>
                          </div>
                          <span className="item-price">{item.price} FCFA</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Offres spéciales */}
          <div className="offers-section">
            <h2>Offres spéciales de la semaine</h2>
            <div className="offers-grid">
              {specialOffers.map((offer, index) => (
                <div key={index} className="offer-card">
                  <div className="offer-day">{offer.day}</div>
                  <div className="offer-details">{offer.offer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="services-section">
            <h2>Nos services supplémentaires</h2>
            <div className="service-cards">
              <div className="service-card">
                <div className="service-icon">🎉</div>
                <h3>Événements privés</h3>
                <p>Anniversaires, mariages, séminaires dans notre salle des fêtes</p>
                <Link to="/salle-fetes" className="btn btn-outline btn-small">Découvrir</Link>
              </div>
              <div className="service-card">
                <div className="service-icon">🍱</div>
                <h3>Service traiteur</h3>
                <p>Pour vos événements sportifs, d'entreprise ou familiaux</p>
                <Link to="/contact" className="btn btn-outline btn-small">Demander devis</Link>
              </div>
              <div className="service-card">
                <div className="service-icon">👥</div>
                <h3>Formules groupes</h3>
                <p>Menus adaptés pour équipes sportives, clubs et associations</p>
                <Link to="/contact" className="btn btn-outline btn-small">Nous contacter</Link>
              </div>
            </div>
          </div>

          {/* Réservation */}
          <div className="reservation-section">
            <div className="reservation-card">
              <h2>Réserver une table</h2>
              <div className="reservation-info">
                <div className="info-item">
                  <span className="info-icon">📞</span>
                  <div>
                    <strong>Par téléphone</strong>
                    <p><a href="tel:+2252722445566">+225 27 22 44 55 66</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">📱</span>
                  <div>
                    <strong>Sur WhatsApp</strong>
                    <p><a href="https://wa.me/2250707778899" target="_blank" rel="noopener noreferrer">+225 07 07 77 88 99</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">🕒</span>
                  <div>
                    <strong>Horaires</strong>
                    <p>Tous les jours : 11h00 - 23h00</p>
                  </div>
                </div>
              </div>
              
              <div className="reservation-buttons">
                <a href="tel:+2252722445566" className="btn btn-primary btn-large">
                  📞 Appeler pour réserver
                </a>
                <a 
                  href="https://wa.me/2250707778899?text=Bonjour%20Elite%20Sports%20!%20Je%20souhaite%20réserver%20une%20table%20au%20restaurant." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-large"
                >
                  💬 Réserver sur WhatsApp
                </a>
              </div>
              
              <p className="reservation-note">
                <small>Pour les groupes de plus de 8 personnes, merci de réserver 24h à l'avance.</small>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RestaurantPage;