import React, { useState } from 'react';
import Button from '../components/common/Button';
import '../styles/components.css';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', label: 'Tous', count: 12 },
    { id: 'tournois', label: '🏆 Tournois', count: 4 },
    { id: 'promotions', label: '💎 Promotions', count: 3 },
    { id: 'nouveautes', label: '✨ Nouveautés', count: 3 },
    { id: 'conseils', label: '💡 Conseils sportifs', count: 2 },
  ];

  const articles = [
    {
      id: 1,
      title: 'Grand Tournoi de Football Elite Cup 2024',
      excerpt: 'Inscriptions ouvertes pour le tournoi annuel de football. Prix à gagner : 1 000 000 FCFA.',
      category: 'tournois',
      date: '15 Mars 2024',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w-800',
      featured: true
    },
    {
      id: 2,
      title: 'Nouvelle Piscine Couverte',
      excerpt: 'Ouverture de notre nouvelle piscine couverte et chauffée. Disponible toute l\'année.',
      category: 'nouveautes',
      date: '10 Mars 2024',
      readTime: '2 min',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w-800',
      featured: true
    },
    {
      id: 3,
      title: 'Promotion Spéciale Abonnement',
      excerpt: 'Abonnez-vous pour 3 mois et obtenez 1 mois gratuit ! Offre limitée.',
      category: 'promotions',
      date: '5 Mars 2024',
      readTime: '2 min',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w-800'
    },
    {
      id: 4,
      title: 'Cours de Yoga Gratuit',
      excerpt: 'Essayez notre cours de yoga tous les samedis matin. Premier cours gratuit.',
      category: 'promotions',
      date: '1 Mars 2024',
      readTime: '1 min',
      image: 'https://images.unsplash.com/photo-1549060279-7e168fce7090?w-800'
    },
    {
      id: 5,
      title: 'Conseils pour Débuter la Course',
      excerpt: 'Nos coachs vous donnent leurs meilleurs conseils pour commencer la course à pied.',
      category: 'conseils',
      date: '28 Février 2024',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd8facb5?w-800'
    },
    {
      id: 6,
      title: 'Soirée Zumba Party',
      excerpt: 'Venez danser avec nous tous les vendredis soir. Ambiance garantie !',
      category: 'evenements',
      date: '25 Février 2024',
      readTime: '2 min',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w-800'
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredArticles = selectedCategory === 'all'
    ? articles
    : articles.filter(article => article.category === selectedCategory);

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Blog & Actualités</h2>
          <p>Restez informés des dernières nouvelles et promotions</p>
        </div>

        {/* Barre de recherche */}
        <div className="blog-search">
          <div className="search-box">
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-btn">🔍</button>
          </div>
          <Button variant="outline">S'abonner à la newsletter</Button>
        </div>

        {/* Articles à la une */}
        {selectedCategory === 'all' && (
          <div className="featured-section">
            <h3>À la une</h3>
            <div className="featured-grid">
              {featuredArticles.map(article => (
                <div key={article.id} className="featured-card">
                  <div className="featured-image">
                    <img src={article.image} alt={article.title} />
                    <span className="article-category">{article.category}</span>
                  </div>
                  <div className="featured-content">
                    <div className="article-meta">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime} de lecture</span>
                    </div>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <Button variant="text">Lire la suite →</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contenu principal */}
        <div className="blog-content">
          {/* Sidebar catégories */}
          <div className="blog-sidebar">
            <div className="categories-card">
              <h4>Catégories</h4>
              <ul className="categories-list">
                {categories.map(cat => (
                  <li 
                    key={cat.id}
                    className={selectedCategory === cat.id ? 'active' : ''}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span className="category-name">{cat.label}</span>
                    <span className="category-count">({cat.count})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="newsletter-card">
              <h4>Newsletter</h4>
              <p>Recevez nos promotions par email</p>
              <input type="email" placeholder="Votre email" />
              <Button variant="primary" fullWidth>S'abonner</Button>
            </div>

            <div className="promo-card">
              <h4>🏆 Prochain tournoi</h4>
              <p>Tournoi Elite Cup 2024</p>
              <p className="promo-date">15-17 Avril 2024</p>
              <Button variant="outline" size="small">S'inscrire</Button>
            </div>
          </div>

          {/* Liste des articles */}
          <div className="articles-list">
            <div className="articles-header">
              <h3>
                {selectedCategory === 'all' 
                  ? 'Tous les articles' 
                  : categories.find(c => c.id === selectedCategory)?.label}
              </h3>
              <div className="sort-options">
                <select>
                  <option>Plus récents</option>
                  <option>Plus populaires</option>
                  <option>Anciens</option>
                </select>
              </div>
            </div>

            <div className="articles-grid">
              {filteredArticles.map(article => (
                <div key={article.id} className="article-card">
                  <div className="article-image">
                    <img src={article.image} alt={article.title} />
                  </div>
                  <div className="article-body">
                    <div className="article-meta">
                      <span className="article-category-badge">{article.category}</span>
                      <span>{article.date}</span>
                    </div>
                    <h4>{article.title}</h4>
                    <p>{article.excerpt}</p>
                    <div className="article-footer">
                      <span>⏱️ {article.readTime}</span>
                      <Button variant="text">Lire →</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <button className="page-btn disabled">← Précédent</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn">Suivant →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPage;