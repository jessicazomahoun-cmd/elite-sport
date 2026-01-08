import React, { useState } from 'react';
import Button from '../common/Button';
import '../../styles/components.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('reservations');
  const [user] = useState({
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    phone: '+225 07 07 77 88 99',
    points: 1250,
    memberSince: '2024-01-15'
  });

  const reservations = [
    {
      id: 'RES-2024-001',
      activity: '⚽ Terrain synthétique',
      date: '15 Mars 2024',
      time: '18:00 - 19:00',
      status: 'confirmée',
      amount: '35 000 FCFA',
      canCancel: true
    },
    {
      id: 'RES-2024-002',
      activity: '🏊 Piscine',
      date: '16 Mars 2024',
      time: '14:00 - 16:00',
      status: 'terminée',
      amount: '6 000 FCFA',
      canCancel: false
    },
    {
      id: 'RES-2024-003',
      activity: '🏋️ Salle de sport',
      date: '20 Mars 2024',
      time: '07:00 - 08:00',
      status: 'à venir',
      amount: '5 000 FCFA',
      canCancel: true
    }
  ];

  const invoices = [
    { id: 'INV-001', date: '15/03/2024', amount: '35 000 FCFA', status: 'payée' },
    { id: 'INV-002', date: '10/03/2024', amount: '65 000 FCFA', status: 'payée' },
    { id: 'INV-003', date: '05/03/2024', amount: '25 000 FCFA', status: 'payée' }
  ];

  const loyaltyPoints = [
    { date: '15/03/2024', activity: 'Réservation terrain', points: '+100' },
    { date: '10/03/2024', activity: 'Parrainage ami', points: '+500' },
    { date: '05/03/2024', activity: 'Achat carte 10 entrées', points: '+300' },
    { date: '01/03/2024', activity: 'Anniversaire', points: '+350' }
  ];

  const handleCancelReservation = (reservationId) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      console.log('Annulation de la réservation:', reservationId);
      alert('Réservation annulée avec succès !');
    }
  };

  return (
    <div className="user-dashboard">
      {/* En-tête profil */}
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-initials">{user.name.split(' ').map(n => n[0]).join('')}</span>
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p className="profile-email">{user.email}</p>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{reservations.length}</span>
              <span className="stat-label">Réservations</span>
            </div>
            <div className="stat">
              <span className="stat-value">{user.points}</span>
              <span className="stat-label">Points</span>
            </div>
            <div className="stat">
              <span className="stat-value">Or</span>
              <span className="stat-label">Niveau</span>
            </div>
          </div>
        </div>
        <div className="profile-actions">
          <Button variant="outline" size="small">✏️ Modifier profil</Button>
        </div>
      </div>

      {/* Barre d'onglets */}
      <div className="dashboard-tabs">
        <button 
          className={`tab ${activeTab === 'reservations' ? 'active' : ''}`}
          onClick={() => setActiveTab('reservations')}
        >
          📅 Mes réservations
        </button>
        <button 
          className={`tab ${activeTab === 'invoices' ? 'active' : ''}`}
          onClick={() => setActiveTab('invoices')}
        >
          🧾 Factures
        </button>
        <button 
          className={`tab ${activeTab === 'loyalty' ? 'active' : ''}`}
          onClick={() => setActiveTab('loyalty')}
        >
          ⭐ Programme fidélité
        </button>
        <button 
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Paramètres
        </button>
      </div>

      {/* Contenu des onglets */}
      <div className="dashboard-content">
        {activeTab === 'reservations' && (
          <div className="reservations-tab">
            <div className="section-header">
              <h3>Mes réservations</h3>
              <Button variant="primary" size="small">
                + Nouvelle réservation
              </Button>
            </div>
            
            <div className="reservations-list">
              {reservations.map((res) => (
                <div key={res.id} className="reservation-card">
                  <div className="reservation-header">
                    <span className="reservation-id">{res.id}</span>
                    <span className={`status-badge status-${res.status}`}>
                      {res.status}
                    </span>
                  </div>
                  
                  <div className="reservation-body">
                    <div className="reservation-info">
                      <h4>{res.activity}</h4>
                      <p>📅 {res.date} | 🕒 {res.time}</p>
                      <p className="reservation-amount">{res.amount}</p>
                    </div>
                    
                    <div className="reservation-actions">
                      {res.canCancel && (
                        <Button 
                          variant="outline" 
                          size="small"
                          onClick={() => handleCancelReservation(res.id)}
                        >
                          Annuler
                        </Button>
                      )}
                      <Button variant="outline" size="small">
                        Détails
                      </Button>
                      {res.status === 'confirmée' && (
                        <Button variant="primary" size="small">
                          QR Code
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="invoices-tab">
            <div className="section-header">
              <h3>Mes factures</h3>
              <Button variant="outline" size="small">
                📥 Télécharger tout
              </Button>
            </div>
            
            <div className="invoices-table">
              <table>
                <thead>
                  <tr>
                    <th>Numéro</th>
                    <th>Date</th>
                    <th>Montant</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.id}</td>
                      <td>{invoice.date}</td>
                      <td>{invoice.amount}</td>
                      <td>
                        <span className={`invoice-status status-${invoice.status}`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td>
                        <Button variant="text" size="small">
                          📄 Voir
                        </Button>
                        <Button variant="text" size="small">
                          ⬇️ Télécharger
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'loyalty' && (
          <div className="loyalty-tab">
            <div className="loyalty-header">
              <div className="loyalty-card">
                <div className="loyalty-level">
                  <span className="level-icon">🏆</span>
                  <div>
                    <h4>Niveau Or</h4>
                    <p>Membre premium</p>
                  </div>
                </div>
                <div className="loyalty-points">
                  <span className="points-count">{user.points} points</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${(user.points % 1000) / 10}%` }}
                    ></div>
                  </div>
                  <p className="progress-text">Prochain niveau: {1000 - (user.points % 1000)} points</p>
                </div>
              </div>
              
              <div className="loyalty-benefits">
                <h4>Vos avantages</h4>
                <ul>
                  <li>✓ 10% de réduction sur toutes les réservations</li>
                  <li>✓ Accès prioritaire aux nouveaux créneaux</li>
                  <li>✓ Invité gratuit 1 fois par mois</li>
                  <li>✓ Accès à la salle VIP</li>
                </ul>
              </div>
            </div>
            
            <div className="points-history">
              <h4>Historique des points</h4>
              <div className="points-list">
                {loyaltyPoints.map((point, index) => (
                  <div key={index} className="point-item">
                    <div className="point-details">
                      <span className="point-date">{point.date}</span>
                      <span className="point-activity">{point.activity}</span>
                    </div>
                    <span className="point-value positive">{point.points}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="rewards-section">
              <h4>Échanger vos points</h4>
              <div className="rewards-grid">
                <div className="reward-card">
                  <h5>1 heure de terrain gratuit</h5>
                  <p className="reward-cost">500 points</p>
                  <Button variant="primary" size="small">Échanger</Button>
                </div>
                <div className="reward-card">
                  <h5>Entrée piscine gratuite</h5>
                  <p className="reward-cost">200 points</p>
                  <Button variant="primary" size="small">Échanger</Button>
                </div>
                <div className="reward-card">
                  <h5>Boisson offerte</h5>
                  <p className="reward-cost">100 points</p>
                  <Button variant="primary" size="small">Échanger</Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-tab">
            <div className="settings-section">
              <h4>Informations personnelles</h4>
              <div className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nom complet</label>
                    <input type="text" defaultValue={user.name} />
                  </div>
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input type="tel" defaultValue={user.phone} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" defaultValue={user.email} />
                </div>
                <Button variant="primary">Enregistrer les modifications</Button>
              </div>
            </div>
            
            <div className="settings-section">
              <h4>Préférences de notification</h4>
              <div className="notification-settings">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Rappels de réservation par email</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Rappels par WhatsApp</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Offres spéciales et promotions</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Newsletter mensuelle</span>
                </label>
              </div>
            </div>
            
            <div className="settings-section danger-zone">
              <h4>Zone dangereuse</h4>
              <Button variant="outline" color="danger">
                🗑️ Supprimer mon compte
              </Button>
              <p className="danger-text">Cette action est irréversible</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;