import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import '../styles/components.css';

const ServicesPage = () => {
  const allServices = [
    {
      id: 'terrain',
      title: '⚽ Terrain Synthétique',
      description: 'Terrain de football 5/7 aux normes internationales',
      price: '35 000 FCFA/h',
      link: '/terrain',
      features: ['Éclairage LED', 'Vestiaires', 'Arbitre disponible']
    },
    {
      id: 'fitness',
      title: '🏋️ Salle de Sport',
      description: 'Matériel moderne et cours collectifs',
      price: '25 000 FCFA/mois',
      link: '/fitness',
      features: ['Cardio', 'Musculation', 'Coaching']
    },
    {
      id: 'piscine',
      title: '🏊 Piscine',
      description: 'Bassin semi-olympique chauffé',
      price: '3 000 FCFA/jour',
      link: '/piscine',
      features: ['Cours natation', 'Espace détente', 'Accès familles']
    },
    {
      id: 'tennis',
      title: '🎾 Tennis',
      description: 'Courts en terre battue et quick',
      price: '25 000 FCFA/h',
      link: '/tennis',
      features: ['Location matériel', 'Cours', 'Tournois']
    },
    {
      id: 'basket',
      title: '🏀 Basket',
      description: 'Terrain couvert aux normes FIBA',
      price: '20 000 FCFA/h',
      link: '/basket',
      features: ['Éclairage pro', 'Tribunes', 'Compétitions']
    },
    {
      id: 'salle-fetes',
      title: '🎉 Salle des Fêtes',
      description: 'Événements jusqu\'à 200 personnes',
      price: 'À partir de 150 000 FCFA',
      link: '/salle-fetes',
      features: ['Sonorisation', 'Éclairage', 'Traiteur']
    },
    {
      id: 'restaurant',
      title: '🍽️ Restaurant & Bar',
      description: 'Cuisine locale et internationale',
      price: 'Menu à partir de 5 000 FCFA',
      link: '/restaurant',
      features: ['Terrasse', 'Happy Hour', 'Service traiteur']
    },
    {
      id: 'autres',
      title: '➕ Autres activités',
      description: 'Volley, badminton, pétanque, etc.',
      price: 'Sur demande',
      link: '/contact',
      features: ['Location matériel', 'Espace adapté', 'Encadrement']
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h1>Tous nos services</h1>
          <p>Découvrez l'ensemble de nos installations et activités</p>
        </div>
        
        <div className="services-filter">
          <button className="filter-btn active">Tous</button>
          <button className="filter-btn">Sports</button>
          <button className="filter-btn">Loisirs</button>
          <button className="filter-btn">Événements</button>
        </div>
        
        <div className="all-services-grid">
          {allServices.map((service) => (
            <div key={service.id} className="service-card-large">
              <div className="service-card-header">
                <h3>{service.title}</h3>
                <span className="service-price-tag">{service.price}</span>
              </div>
              
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features-list">
                {service.features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
              
              <div className="service-card-actions">
                <Link to={service.link}>
                  <Button variant="primary" size="small">
                    Détails
                  </Button>
                </Link>
                <Link to="/reservation">
                  <Button variant="outline" size="small">
                    Réserver
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="services-info">
          <div className="info-card">
            <h3>📞 Besoin d'aide ?</h3>
            <p>Notre équipe est à votre disposition pour vous conseiller.</p>
            <a href="tel:+2252722445566" className="btn btn-outline">Appeler maintenant</a>
          </div>
          
          <div className="info-card">
            <h3>🎯 Forfaits personnalisés</h3>
            <p>Créons ensemble un forfait adapté à vos besoins.</p>
            <Link to="/contact" className="btn btn-primary">Demander un devis</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;