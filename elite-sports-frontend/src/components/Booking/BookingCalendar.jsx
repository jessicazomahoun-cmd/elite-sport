import React, { useState } from 'react';
import '../../styles/components.css';

const BookingCalendar = ({ onBookingReady }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('terrain');
  
  const activities = [
    { id: 'terrain', label: '⚽ Terrain synthétique', price: '35 000 FCFA/h' },
    { id: 'salle', label: '🏋️ Salle de sport', price: '5 000 FCFA/jour' },
    { id: 'piscine', label: '🏊 Piscine', price: '3 000 FCFA/personne' },
    { id: 'tennis', label: '🎾 Tennis', price: '25 000 FCFA/h' },
  ];
  
  // Générer les prochains 7 jours
  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('fr-FR', { weekday: 'short' }),
        number: date.getDate(),
        available: i !== 2, // Exemple: 3ème jour non disponible
      });
    }
    return days;
  };
  
  const timeSlots = [
    { time: '08:00', available: true },
    { time: '10:00', available: true },
    { time: '12:00', available: false },
    { time: '14:00', available: true },
    { time: '16:00', available: true },
    { time: '18:00', available: true },
    { time: '20:00', available: false },
    { time: '22:00', available: true },
  ];

  const handlePayClick = () => {
    if (!selectedDate || !selectedTime) {
      alert('Veuillez sélectionner une date et une heure');
      return;
    }

    const activity = activities.find(a => a.id === selectedActivity);
    
    // Extraire le prix numérique
    const priceMatch = activity?.price?.match(/\d+/g);
    const price = priceMatch ? parseInt(priceMatch.join('')) : 35000;
    
    const bookingDetails = {
      id: 'RES-' + Date.now().toString().slice(-6),
      activity: activity?.label || 'Activité',
      date: new Date(selectedDate).toLocaleDateString('fr-FR'),
      time: selectedTime,
      duration: '1 heure',
      price: price,
      players: selectedActivity === 'terrain' ? 14 : 1,
      status: 'en attente de paiement'
    };
    
    console.log('Détails de la réservation:', bookingDetails);
    
    // Appelle la fonction parent pour passer à l'étape de paiement
    if (onBookingReady) {
      onBookingReady(bookingDetails);
    } else {
      console.error('onBookingReady n\'est pas défini');
      alert('Erreur: Impossible de procéder au paiement');
    }
  };

  const handleTimeSlotClick = (time, available) => {
    if (available) {
      setSelectedTime(time);
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-steps">
        <div className="step active">
          <span className="step-number">1</span>
          <span className="step-label">Choisir l'activité</span>
        </div>
        <div className="step">
          <span className="step-number">2</span>
          <span className="step-label">Date & Heure</span>
        </div>
        <div className="step">
          <span className="step-number">3</span>
          <span className="step-label">Paiement</span>
        </div>
      </div>
      
      <div className="booking-content">
        {/* Étape 1: Choix de l'activité */}
        <div className="booking-step">
          <h3>1. Quelle activité ?</h3>
          <div className="activities-grid">
            {activities.map((activity) => (
              <div 
                key={activity.id}
                className={`activity-card ${selectedActivity === activity.id ? 'selected' : ''}`}
                onClick={() => setSelectedActivity(activity.id)}
              >
                <div className="activity-icon">
                  {activity.label.split(' ')[0]}
                </div>
                <div className="activity-info">
                  <h4>{activity.label}</h4>
                  <p className="activity-price">{activity.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Étape 2: Calendrier */}
        <div className="booking-step">
          <h3>2. Choisir la date</h3>
          <div className="calendar">
            {getNextDays().map((day) => (
              <div 
                key={day.date}
                className={`day-card ${day.available ? '' : 'unavailable'} ${selectedDate === day.date ? 'selected' : ''}`}
                onClick={() => day.available && setSelectedDate(day.date)}
              >
                <div className="day-name">{day.day}</div>
                <div className="day-number">{day.number}</div>
                {!day.available && (
                  <div className="day-status">Complet</div>
                )}
              </div>
            ))}
          </div>
          
          {/* Étape 3: Créneaux horaires */}
          {selectedDate && (
            <>
              <h3>3. Choisir l'heure</h3>
              <div className="time-slots">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    className={`time-slot ${slot.available ? '' : 'unavailable'} ${selectedTime === slot.time ? 'selected' : ''}`}
                    onClick={() => handleTimeSlotClick(slot.time, slot.available)}
                    disabled={!slot.available}
                  >
                    {slot.time}
                    {!slot.available && <span className="slot-status">Réservé</span>}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        {/* Récapitulatif et bouton Payer */}
        {(selectedDate && selectedTime) && (
          <div className="booking-summary">
            <h3>Récapitulatif</h3>
            <div className="summary-details">
              <p><strong>Activité:</strong> {activities.find(a => a.id === selectedActivity)?.label}</p>
              <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString('fr-FR')}</p>
              <p><strong>Heure:</strong> {selectedTime}</p>
              <p><strong>Prix:</strong> {activities.find(a => a.id === selectedActivity)?.price}</p>
            </div>
            <button 
              className="btn btn-primary btn-large"
              onClick={handlePayClick}
            >
              Payer avec MoMo
            </button>
            <p className="payment-note">
              Vous serez redirigé vers le formulaire de paiement
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingCalendar;