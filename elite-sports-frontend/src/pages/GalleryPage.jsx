import React, { useState } from 'react';
import '../styles/components.css';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', label: 'Toutes les photos' },
    { id: 'terrain', label: '⚽ Terrain' },
    { id: 'piscine', label: '🏊 Piscine' },
    { id: 'fitness', label: '🏋️ Fitness' },
    { id: 'evenements', label: '🎉 Événements' },
    { id: 'restaurant', label: '🍽️ Restaurant' },
  ];

  const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', category: 'terrain', title: 'Match de football' },
    { id: 2, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', category: 'fitness', title: 'Salle de sport' },
    { id: 3, src: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800', category: 'piscine', title: 'Piscine olympique' },
    { id: 4, src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800', category: 'evenements', title: 'Mariage' },
    { id: 5, src: 'https://images.unsplash.com/photo-1595435934247-5d33b7f92c60?w=800', category: 'terrain', title: 'Tournoi de tennis' },
    { id: 6, src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', category: 'restaurant', title: 'Restaurant' },
    { id: 7, src: 'https://images.unsplash.com/photo-1549060279-7e168fce7090?w=800', category: 'fitness', title: 'Cours de yoga' },
    { id: 8, src: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800', category: 'piscine', title: 'Cours de natation' },
    { id: 9, src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800', category: 'evenements', title: 'Anniversaire' },
    { id: 10, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', category: 'fitness', title: 'Musculation' },
    { id: 11, src: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800', category: 'terrain', title: 'Tournoi de basket' },
    { id: 12, src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', category: 'fitness', title: 'Cardio training' },
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Galerie Photos</h2>
          <p>Découvrez l'ambiance Elite Sports en images</p>
        </div>

        {/* Filtres par catégorie */}
        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grille de photos */}
        <div className="gallery-grid">
          {filteredImages.map(image => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => openLightbox(image)}
            >
              <img 
                src={image.src} 
                alt={image.title} 
                loading="lazy"
              />
              <div className="gallery-overlay">
                <span className="gallery-category">{image.category}</span>
                <h4 className="gallery-title">{image.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Vidéos */}
        <div className="videos-section">
          <h3>Vidéos de nos activités</h3>
          <div className="videos-grid">
            <div className="video-card">
              <div className="video-thumbnail">
                <div className="play-button">▶</div>
              </div>
              <h4>Tournoi Elite Cup 2024</h4>
            </div>
            <div className="video-card">
              <div className="video-thumbnail">
                <div className="play-button">▶</div>
              </div>
              <h4>Visite guidée du complexe</h4>
            </div>
            <div className="video-card">
              <div className="video-thumbnail">
                <div className="play-button">▶</div>
              </div>
              <h4>Témoignages clients</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>×</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>Catégorie: {selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleryPage;