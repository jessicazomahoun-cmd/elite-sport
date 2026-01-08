import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import { CardImage, CardBody, CardTitle, CardText } from '../common/Card';
import Button from '../common/Button';
import '../../styles/components.css';

const ServicesGrid = () => {
  const services = [
    {
      id: 1,
      title: '⚽ Terrain Synthétique',
      description: 'Terrain de football 5/7 aux normes internationales. Éclairage nocturne, vestiaires.',
      features: ['35 000 FCFA/heure', 'Jusqu\'à 14 joueurs', 'Réservation en ligne'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop',
      link: '/terrain',
      reservationLink: '/reservation?activity=terrain'
    },
    {
      id: 2,
      title: '🏋️ Salle de Sport',
      description: 'Matériel moderne, coachs certifiés, cours collectifs (Zumba, Yoga, Cardio).',
      features: ['Abonnement mensuel', 'Cours collectifs', 'Coaching perso'],
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&auto=format&fit=crop',
      link: '/fitness',
      reservationLink: '/reservation?activity=fitness'
    },
    {
      id: 3,
      title: '🏊 Piscine',
      description: 'Bassin semi-olympique, horaires familles, cours de natation pour tous niveaux.',
      features: ['Accès journée', 'Cours enfants/adultes', 'Espace détente'],
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=400&auto=format&fit=crop',
      link: '/piscine',
      reservationLink: '/reservation?activity=piscine'
    },
    {
      id: 4,
      title: '🎉 Salle des Fêtes',
      description: 'Idéale pour anniversaires, mariages, séminaires. Jusqu\'à 200 personnes.',
      features: ['Formules complètes', 'Sonorisation', 'Décoration incluse'],
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&auto=format&fit=crop',
      link: '/salle-fetes',
      reservationLink: '/contact?service=salle-fetes'
    },
    {
      id: 5,
      title: '🎾 Tennis',
      description: 'Courts en terre battue et quick. Matériel de location disponible.',
      features: ['25 000 FCFA/heure', 'Cours particuliers', 'Tournois mensuels'],
      image: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c60?w=400&auto=format&fit=crop',
      link: '/tennis',
      reservationLink: '/reservation?activity=tennis'
    },
    {
      id: 6,
      title: '🍽️ Restaurant & Bar',
      description: 'Cuisine locale et internationale. Espace climatisé, terrasse panoramique.',
      features: ['Menu varié', 'Happy Hour', 'Service traiteur'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&auto=format&fit=crop',
      link: '/restaurant',
      reservationLink: '/contact?service=restaurant'
    },
  ];
  
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Nos Services Premium</h2>
          <p>Découvrez toutes nos installations de qualité</p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <Card key={service.id} hover={true}>
              <CardImage src={service.image} alt={service.title} />
              <CardBody>
                <CardTitle>{service.title}</CardTitle>
                <CardText>{service.description}</CardText>
                
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
                
                <div className="card-actions">
                  <Link to={service.link}>
                    <Button variant="outline" size="small">
                      Détails
                    </Button>
                  </Link>
                  <Link to={service.reservationLink}>
                    <Button variant="primary" size="small">
                      Réserver
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;