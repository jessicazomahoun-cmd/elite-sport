import React, { useState } from 'react';
import Button from '../common/Button';
import '../../styles/components.css';

const PaymentForm = ({ amount, bookingId, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: choix méthode, 2: détails, 3: confirmation

  const paymentMethods = [
    { id: 'momo', name: 'Mobile Money (MoMo)', icon: '📱', color: '#8A2BE2' },
    { id: 'wave', name: 'Wave', icon: '🌊', color: '#00B4D8' },
    { id: 'card', name: 'Carte Bancaire', icon: '💳', color: '#FF6B6B' },
    { id: 'cash', name: 'Paiement sur place', icon: '💵', color: '#52B788' },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulation d'un paiement
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      
      // Simuler l'envoi du reçu par email/WhatsApp
      if (onSuccess) {
        onSuccess({
          success: true,
          transactionId: 'TRX' + Date.now(),
          amount: amount,
          method: paymentMethod,
          timestamp: new Date().toISOString()
        });
      }
    }, 2000);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
  };

  if (step === 1) {
    return (
      <div className="payment-container">
        <h3>Choisissez votre méthode de paiement</h3>
        <p className="payment-amount">Montant à payer : <strong>{formatAmount(amount)}</strong></p>
        
        <div className="payment-methods">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`payment-method-card ${paymentMethod === method.id ? 'selected' : ''}`}
              onClick={() => setPaymentMethod(method.id)}
              style={{ borderColor: method.color }}
            >
              <div className="method-icon" style={{ backgroundColor: method.color }}>
                {method.icon}
              </div>
              <div className="method-info">
                <h4>{method.name}</h4>
                {method.id === 'momo' && <p>Orange Money, MTN Mobile Money</p>}
                {method.id === 'wave' && <p>Wave, Free Money</p>}
                {method.id === 'card' && <p>Visa, Mastercard, Carte locale</p>}
                {method.id === 'cash' && <p>Payer à l'accueil</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="payment-actions">
          <Button 
            variant="primary" 
            size="large" 
            fullWidth
            onClick={() => setStep(2)}
            disabled={!paymentMethod}
          >
            Continuer
          </Button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="payment-container">
        <h3>Détails du paiement</h3>
        
        <div className="payment-summary">
          <div className="summary-item">
            <span>Référence :</span>
            <strong>{bookingId}</strong>
          </div>
          <div className="summary-item">
            <span>Méthode :</span>
            <strong>{paymentMethods.find(m => m.id === paymentMethod)?.name}</strong>
          </div>
          <div className="summary-item total">
            <span>Total :</span>
            <strong className="total-amount">{formatAmount(amount)}</strong>
          </div>
        </div>

        {paymentMethod === 'momo' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="phone">Numéro de téléphone *</label>
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Ex: 07 07 77 88 99"
                required
              />
              <p className="help-text">Vous recevrez une demande de paiement sur ce numéro</p>
            </div>
          </div>
        )}

        {paymentMethod === 'wave' && (
          <div className="payment-details">
            <div className="wave-instructions">
              <p>1. Ouvrez l'application Wave</p>
              <p>2. Scannez le QR code ci-dessous</p>
              <p>3. Confirmez le paiement de {formatAmount(amount)}</p>
              
              <div className="qr-code-placeholder">
                <div className="qr-code">
                  {/* Placeholder pour QR code */}
                  <div className="qr-pattern"></div>
                  <span>QR Code Wave</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {paymentMethod === 'card' && (
          <div className="payment-details">
            <div className="card-form">
              <div className="form-group">
                <label htmlFor="cardNumber">Numéro de carte</label>
                <input
                  type="text"
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiry">Date d'expiration</label>
                  <input
                    type="text"
                    id="expiry"
                    placeholder="MM/AA"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="cardName">Nom sur la carte</label>
                <input
                  type="text"
                  id="cardName"
                  placeholder="JEAN DUPONT"
                />
              </div>
            </div>
          </div>
        )}

        {paymentMethod === 'cash' && (
          <div className="payment-details">
            <div className="cash-instructions">
              <div className="alert-info">
                <span>ℹ️</span>
                <div>
                  <h4>Paiement à l'accueil</h4>
                  <p>Présentez-vous à l'accueil Elite Sports avec votre numéro de réservation pour régler.</p>
                </div>
              </div>
              
              <div className="reservation-card">
                <h4>Votre réservation</h4>
                <p><strong>Référence :</strong> {bookingId}</p>
                <p><strong>Montant :</strong> {formatAmount(amount)}</p>
                <p><strong>À régler à :</strong> L'accueil Elite Sports</p>
              </div>
            </div>
          </div>
        )}

        <div className="payment-actions">
          <Button 
            variant="outline" 
            size="medium"
            onClick={() => setStep(1)}
          >
            ← Retour
          </Button>
          <Button 
            variant="primary" 
            size="large"
            onClick={handlePayment}
            disabled={isProcessing || (paymentMethod === 'momo' && !phoneNumber)}
            fullWidth
          >
            {isProcessing ? (
              <>
                <span className="spinner"></span>
                Traitement en cours...
              </>
            ) : (
              `Payer ${formatAmount(amount)}`
            )}
          </Button>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="payment-success">
        <div className="success-icon">✅</div>
        <h3>Paiement Réussi !</h3>
        <p>Votre réservation est confirmée</p>
        
        <div className="receipt">
          <div className="receipt-header">
            <h4>Elite Sports - Reçu de paiement</h4>
            <span className="receipt-id">#{bookingId}</span>
          </div>
          
          <div className="receipt-body">
            <div className="receipt-item">
              <span>Montant payé</span>
              <strong>{formatAmount(amount)}</strong>
            </div>
            <div className="receipt-item">
              <span>Méthode</span>
              <strong>{paymentMethods.find(m => m.id === paymentMethod)?.name}</strong>
            </div>
            <div className="receipt-item">
              <span>Date</span>
              <strong>{new Date().toLocaleDateString('fr-FR')}</strong>
            </div>
            <div className="receipt-item">
              <span>Heure</span>
              <strong>{new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</strong>
            </div>
          </div>
          
          <div className="receipt-footer">
            <p>Un reçu a été envoyé à votre email et WhatsApp</p>
          </div>
        </div>
        
        <div className="success-actions">
          <Button 
            variant="primary" 
            size="large"
            onClick={() => window.print()}
          >
            📄 Imprimer le reçu
          </Button>
          <Button 
            variant="outline" 
            size="large"
            onClick={() => window.location.href = '/'}
          >
            ← Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }
};

export default PaymentForm;