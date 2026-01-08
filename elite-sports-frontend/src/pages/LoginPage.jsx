import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import '../styles/components.css';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    confirmPassword: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // Simuler la connexion
      console.log('Connexion avec:', formData.email);
      alert('Connexion réussie !');
      navigate('/dashboard');
    } else {
      // Simuler l'inscription
      if (formData.password !== formData.confirmPassword) {
        alert('Les mots de passe ne correspondent pas !');
        return;
      }
      console.log('Inscription avec:', formData);
      alert('Inscription réussie ! Veuillez vous connecter.');
      setIsLogin(true);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Connexion avec ${provider}`);
    alert(`Connexion avec ${provider} - Simulation`);
  };

  return (
    <section className="section auth-section">
      <div className="container">
        <div className="auth-container">
          <div className="auth-header">
            <h2>{isLogin ? 'Connexion' : 'Créer un compte'}</h2>
            <p>
              {isLogin 
                ? 'Connectez-vous pour gérer vos réservations' 
                : 'Rejoignez Elite Sports et profitez de nos avantages'}
            </p>
          </div>

          <div className="auth-card">
            {/* Onglets Connexion/Inscription */}
            <div className="auth-tabs">
              <button 
                className={`auth-tab ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Connexion
              </button>
              <button 
                className={`auth-tab ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Inscription
              </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom et prénom"
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre@email.com"
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="phone">Téléphone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+225 00 00 00 00"
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="password">Mot de passe *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder={isLogin ? 'Votre mot de passe' : 'Minimum 8 caractères'}
                  minLength={isLogin ? 1 : 8}
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirmer le mot de passe *</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Retapez votre mot de passe"
                  />
                </div>
              )}

              {isLogin && (
                <div className="auth-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Se souvenir de moi</span>
                  </label>
                  <Link to="/forgot-password" className="forgot-password">
                    Mot de passe oublié ?
                  </Link>
                </div>
              )}

              <Button 
                type="submit" 
                variant="primary" 
                size="large" 
                fullWidth
              >
                {isLogin ? 'Se connecter' : 'S\'inscrire'}
              </Button>
            </form>

            {/* Séparateur */}
            <div className="auth-separator">
              <span>Ou continuer avec</span>
            </div>

            {/* Boutons sociaux */}
            <div className="social-auth">
              <Button 
                variant="outline" 
                size="medium"
                fullWidth
                onClick={() => handleSocialLogin('Google')}
              >
                <span className="social-icon">🔵</span> Google
              </Button>
              <Button 
                variant="outline" 
                size="medium"
                fullWidth
                onClick={() => handleSocialLogin('Facebook')}
              >
                <span className="social-icon">📘</span> Facebook
              </Button>
            </div>

            {/* Lien de bascule */}
            <div className="auth-switch">
              <p>
                {isLogin ? 'Pas encore de compte ?' : 'Déjà un compte ?'}{' '}
                <button 
                  type="button" 
                  className="switch-link"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? 'S\'inscrire' : 'Se connecter'}
                </button>
              </p>
            </div>

            {/* Conditions */}
            {!isLogin && (
              <div className="auth-terms">
                <p className="terms-text">
                  En vous inscrivant, vous acceptez nos{' '}
                  <Link to="/terms">Conditions d'utilisation</Link> et notre{' '}
                  <Link to="/privacy">Politique de confidentialité</Link>
                </p>
              </div>
            )}
          </div>

          {/* Avantages de l'inscription */}
          {!isLogin && (
            <div className="auth-benefits">
              <h3>Pourquoi s'inscrire ?</h3>
              <div className="benefits-grid">
                <div className="benefit">
                  <span className="benefit-icon">⭐</span>
                  <h4>Points fidélité</h4>
                  <p>Gagnez des points à chaque réservation</p>
                </div>
                <div className="benefit">
                  <span className="benefit-icon">⚡</span>
                  <h4>Réservation rapide</h4>
                  <p>Réservez en 2 clics avec vos infos sauvegardées</p>
                </div>
                <div className="benefit">
                  <span className="benefit-icon">🎁</span>
                  <h4>Offres exclusives</h4>
                  <p>Accès aux promotions réservées aux membres</p>
                </div>
                <div className="benefit">
                  <span className="benefit-icon">📱</span>
                  <h4>Suivi en temps réel</h4>
                  <p>Gérez toutes vos réservations au même endroit</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LoginPage;