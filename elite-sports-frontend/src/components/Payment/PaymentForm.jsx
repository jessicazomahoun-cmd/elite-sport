import React, { useState } from 'react';
import '../../styles/components.css';

const PaymentForm = ({ amount, bookingId, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1);

  const paymentMethods = [
    { id: 'momo', name: 'Mobile Money (MoMo)', icon: '📱', color: '#8A2BE2' },
    { id: 'wave', name: 'Wave', icon: '🌊', color: '#00B4D8' },
    { id: 'card', name: 'Carte Bancaire', icon: '💳', color: '#FF6B6B' },
    { id: 'cash', name: 'Paiement sur place', icon: '💵', color: '#52B788' },
  ];

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulation de paiement
    setTimeout(() => {
      setIsProcessing(false);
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

  // Étape 1: Choix de la méthode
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
                {method.id === 'card' && <p>Visa, Mastercard</p>}
                {method.id === 'cash' && <p>Payer à l'accueil</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="payment-actions">
          <button 
            className="btn btn-primary btn-large"
            onClick={() => setStep(2)}
            style={{width: '100%'}}
          >
            Continuer vers le paiement
          </button>
        </div>
      </div>
    );
  }

  // Étape 2: Détails du paiement
  if (step === 2) {
    return (
      <div className="payment-container">
        <h3>Finaliser le paiement</h3>
        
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
              <label>Numéro de téléphone *</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="07 07 77 88 99"
                required
              />
              <p className="help-text">Vous recevrez une demande de paiement sur ce numéro</p>
            </div>
          </div>
        )}

        <div className="payment-actions">
          <button 
            className="btn btn-outline"
            onClick={() => setStep(1)}
          >
            ← Retour
          </button>
          <button 
            className="btn btn-primary btn-large"
            onClick={handlePayment}
            disabled={isProcessing || (paymentMethod === 'momo' && !phoneNumber)}
            style={{flex: 1}}
          >
            {isProcessing ? 'Traitement en cours...' : `Payer ${formatAmount(amount)}`}
          </button>
        </div>
      </div>
    );
  }

  // Étape 3: Confirmation
  return (
    <div className="payment-success">
      <div className="success-icon">✅</div>
      <h3>Paiement Réussi !</h3>
      <p>Votre réservation est confirmée</p>
      
      <div className="receipt">
        <div className="receipt-header">
          <h4>Reçu de paiement</h4>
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
        </div>
      </div>
      
      <div className="success-actions">
        <button 
          className="btn btn-primary"
          onClick={() => window.print()}
        >
          📄 Imprimer le reçu
        </button>
        <button 
          className="btn btn-outline"
          onClick={() => window.location.href = '/'}
        >
          ← Retour à l'accueil
        </button>
      </div>
    </div>
  );
};

export default PaymentForm;