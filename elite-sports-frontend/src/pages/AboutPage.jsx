import React from 'react';
import '../styles/components.css';

const AboutPage = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="about-header">
          <h1>À propos d'Elite Sports</h1>
          <p className="subtitle">Notre histoire, notre mission, notre équipe</p>
        </div>
        
        <div className="about-content">
          <div className="about-section">
            <h2>Notre histoire</h2>
            <p>
              Fondé en 2020, Elite Sports est né d'une passion pour le sport et du désir 
              de créer un espace où chacun peut pratiquer ses activités favorites dans 
              un environnement moderne et convivial.
            </p>
            <p>
              De notre premier terrain de football à aujourd'hui, nous avons développé 
              un complexe sportif complet avec des installations de qualité internationale.
            </p>
          </div>
          
          <div className="about-section">
            <h2>Notre mission</h2>
            <p>
              Rendre le sport accessible à tous, des débutants aux athlètes confirmés, 
              en offrant des installations modernes, un accompagnement professionnel 
              et une communauté bienveillante.
            </p>
          </div>
          
          <div className="about-section">
            <h2>Nos valeurs</h2>
            <div className="values-grid">
              <div className="value-card">
                <span className="value-icon">🤝</span>
                <h3>Communauté</h3>
                <p>Créer des liens autour du sport</p>
              </div>
              <div className="value-card">
                <span className="value-icon">⭐</span>
                <h3>Excellence</h3>
                <p>Toujours offrir le meilleur</p>
              </div>
              <div className="value-card">
                <span className="value-icon">💚</span>
                <h3>Accessibilité</h3>
                <p>Sport pour tous les niveaux</p>
              </div>
              <div className="value-card">
                <span className="value-icon">🏆</span>
                <h3>Innovation</h3>
                <p>Installations à la pointe</p>
              </div>
            </div>
          </div>
          
          <div className="about-section">
            <h2>Notre équipe</h2>
            <p>
              Des coachs certifiés, des professionnels du sport et une équipe 
              administrative dévouée à votre service.
            </p>
            <a href="/contact" className="btn btn-primary">Rencontrer l'équipe</a>
          </div>
          
          <div className="about-cta">
            <h2>Prêt à nous rejoindre ?</h2>
            <div className="cta-buttons">
              <a href="/reservation" className="btn btn-primary btn-large">Réserver maintenant</a>
              <a href="/contact" className="btn btn-outline btn-large">Nous contacter</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;