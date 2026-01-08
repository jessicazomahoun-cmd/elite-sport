import React, { useState } from 'react';
import BookingCalendar from '../components/Booking/BookingCalendar';
import PaymentForm from '../components/Payment/PaymentForm';
import '../styles/components.css';

const BookingPage = () => {
  const [bookingStep, setBookingStep] = useState('selection'); // 'selection', 'payment', 'confirmation'
  const [bookingDetails, setBookingDetails] = useState(null);

  // Cette fonction est appelée quand la réservation est prête
  const handleBookingReady = (details) => {
    setBookingDetails(details);
    setBookingStep('payment');
  };

  // Quand le paiement est réussi
  const handlePaymentSuccess = (paymentResult) => {
    console.log('Paiement réussi:', paymentResult);
    setBookingStep('confirmation');
    
    // Envoyer la confirmation par email/WhatsApp (simulation)
    setTimeout(() => {
      alert(`✅ Réservation confirmée !\nUn reçu a été envoyé à votre email.\nRéférence: ${bookingDetails.id}`);
    }, 500);
  };

  // Réinitialiser pour une nouvelle réservation
  const handleNewBooking = () => {
    setBookingStep('selection');
    setBookingDetails(null);
  };

  // Données de démo pour la réservation
  const demoBooking = {
    id: 'RES-' + Date.now().toString().slice(-6),
    activity: '⚽ Terrain synthétique',
    date: new Date().toLocaleDateString('fr-FR'),
    time: '18:00 - 19:00',
    duration: '1 heure',
    price: 35000,
    players: 10
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Réservation en ligne</h2>
          <p>Réservez votre activité en quelques clics</p>
        </div>

        {/* Indicateur d'étape */}
        <div className="booking-steps-indicator">
          <div className={`step-indicator ${bookingStep === 'selection' ? 'active' : 'completed'}`}>
            <span className="step-number">1</span>
            <span className="step-label">Sélection</span>
          </div>
          <div className={`step-indicator ${bookingStep === 'payment' ? 'active' : bookingStep === 'confirmation' ? 'completed' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Paiement</span>
          </div>
          <div className={`step-indicator ${bookingStep === 'confirmation' ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Confirmation</span>
          </div>
        </div>

        {/* Contenu selon l'étape */}
        {bookingStep === 'selection' && (
          <>
            <BookingCalendar onBookingReady={handleBookingReady} />
            
            {/* Exemple rapide pour tester */}
            <div className="quick-booking-demo">
              <h3>💡 Test rapide du paiement</h3>
              <p>Cliquez ici pour tester directement le système de paiement :</p>
              <button 
                className="btn btn-outline"
                onClick={() => handleBookingReady(demoBooking)}
              >
                Tester le paiement (Terrain à 35 000 FCFA)
              </button>
            </div>
          </>
        )}

        {bookingStep === 'payment' && bookingDetails && (
          <div className="payment-step">
            <div className="booking-summary-card">
              <h3>Résumé de votre réservation</h3>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Activité :</span>
                  <strong>{bookingDetails.activity}</strong>
                </div>
                <div className="summary-row">
                  <span>Date :</span>
                  <strong>{bookingDetails.date}</strong>
                </div>
                <div className="summary-row">
                  <span>Créneau :</span>
                  <strong>{bookingDetails.time}</strong>
                </div>
                <div className="summary-row">
                  <span>Durée :</span>
                  <strong>{bookingDetails.duration}</strong>
                </div>
                <div className="summary-row">
                  <span>Nombre de joueurs :</span>
                  <strong>{bookingDetails.players}</strong>
                </div>
                <div className="summary-row total">
                  <span>Total à payer :</span>
                  <strong className="total-amount">
                    {bookingDetails.price.toLocaleString('fr-FR')} FCFA
                  </strong>
                </div>
              </div>
            </div>

            <PaymentForm
              amount={bookingDetails.price}
              bookingId={bookingDetails.id}
              onSuccess={handlePaymentSuccess}
            />

            <button 
              className="btn btn-outline"
              onClick={() => setBookingStep('selection')}
            >
              ← Modifier la réservation
            </button>
          </div>
        )}

        {bookingStep === 'confirmation' && (
          <div className="confirmation-step">
            <div className="success-message">
              <div className="success-icon">🎉</div>
              <h3>Réservation confirmée !</h3>
              <p>Votre activité a été réservée avec succès.</p>
              
              {bookingDetails && (
                <div className="confirmation-details">
                  <div className="detail-card">
                    <h4>Détails de la réservation</h4>
                    <p><strong>Référence :</strong> {bookingDetails.id}</p>
                    <p><strong>Activité :</strong> {bookingDetails.activity}</p>
                    <p><strong>Date :</strong> {bookingDetails.date} à {bookingDetails.time}</p>
                    <p><strong>Montant payé :</strong> {bookingDetails.price.toLocaleString('fr-FR')} FCFA</p>
                  </div>
                  
                  <div className="next-steps">
                    <h4>Prochaines étapes :</h4>
                    <ul>
                      <li>✓ Un email de confirmation a été envoyé</li>
                      <li>✓ Un message WhatsApp avec le QR code arrivera 2h avant</li>
                      <li>✓ Présentez-vous 15 minutes avant le créneau</li>
                      <li>✓ Ayez votre pièce d'identité et la référence de réservation</li>
                    </ul>
                  </div>
                </div>
              )}
              
              <div className="confirmation-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => window.print()}
                >
                  🖨️ Imprimer la confirmation
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={handleNewBooking}
                >
                  📅 Faire une nouvelle réservation
                </button>
                <a 
                  href="/dashboard" 
                  className="btn btn-outline"
                >
                  👤 Voir mes réservations
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookingPage;