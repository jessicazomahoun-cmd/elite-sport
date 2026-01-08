import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import WhatsAppButton from './components/Layout/WhatsAppButton';
import './styles/main.css';
import './styles/components.css';

// Pages principales
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import LoginPage from './pages/LoginPage';
import UserDashboard from './components/User/UserDashboard';

// Pages de services
import TerrainPage from './pages/services/TerrainPage';
import FitnessPage from './pages/services/FitnessPage';
import PiscinePage from './pages/services/PiscinePage';
import SalleFetesPage from './pages/services/SalleFetesPage';
import RestaurantPage from './pages/services/RestaurantPage';
import TennisPage from './pages/services/TennisPage';
import BasketPage from './pages/services/BasketPage';

// Pages légales
import CGVPage from './pages/legal/CGVPage';
import PrivacyPage from './pages/legal/PrivacyPage';
import LegalPage from './pages/legal/LegalPage';

// Pages supplémentaires
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import EventsPage from './pages/EventsPage';
import PartnersPage from './pages/PartnersPage';
import CareersPage from './pages/CareersPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            {/* Page d'accueil */}
            <Route path="/" element={<HomePage />} />
            
            {/* Pages principales */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/reservation" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/galerie" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/evenements" element={<EventsPage />} />
            
            {/* Pages de services */}
            <Route path="/terrain" element={<TerrainPage />} />
            <Route path="/fitness" element={<FitnessPage />} />
            <Route path="/piscine" element={<PiscinePage />} />
            <Route path="/salle-fetes" element={<SalleFetesPage />} />
            <Route path="/restaurant" element={<RestaurantPage />} />
            <Route path="/tennis" element={<TennisPage />} />
            <Route path="/basket" element={<BasketPage />} />
            
            {/* Authentification */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<LoginPage />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            
            {/* Pages légales */}
            <Route path="/cgv" element={<CGVPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/mentions-legales" element={<LegalPage />} />
            
            {/* Pages supplémentaires */}
            <Route path="/partenaires" element={<PartnersPage />} />
            <Route path="/carrieres" element={<CareersPage />} />
            <Route path="/faq" element={<FAQPage />} />
            
            {/* 404 - Page non trouvée */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

// Pages simplifiées à créer
function ForgotPasswordPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="auth-container">
          <h2>Mot de passe oublié</h2>
          <p>Entrez votre email pour réinitialiser votre mot de passe</p>
          {/* Formulaire de réinitialisation */}
        </div>
      </div>
    </section>
  );
}

function FAQPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>FAQ - Questions fréquentes</h1>
        {/* Contenu FAQ */}
      </div>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="not-found-page">
          <h1>404 - Page non trouvée</h1>
          <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
          <div className="not-found-actions">
            <a href="/" className="btn btn-primary">Retour à l'accueil</a>
            <a href="/contact" className="btn btn-outline">Nous contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;