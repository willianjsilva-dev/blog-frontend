import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import './ArticleList.css';

interface Article {
  id: number;
  title: string;
  content: string;
  banner: string;
  author_name: string;
  created_at: string;
}

const ArticleList = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/articles').then(res => {
      setArticles(res.data);
      setLoading(false);
    });
  }, []);

  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="article-list-page">
        <div className="article-list-header">
          <h1>Todos os Artigos</h1>
          <p>Explore nossa coleção completa de artigos técnicos</p>
          <input
            type="text"
            placeholder="Pesquisar artigos..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {loading ? (
          <p className="loading">Carregando...</p>
        ) : (
          <div className="articles-grid">
            {filtered.map(article => (
              <Link to={`/articles/${article.id}`} key={article.id} className="article-card">
                <div className="article-card-banner">
                  {article.banner
                    ? <img src={`data:image/jpeg;base64,${article.banner.replace(/[\n\r]/g, '').trim()}`} alt={article.title} />
                    : <div className="banner-placeholder">Lorem ipsum</div>
                  }
                </div>
                <div className="article-card-body">
                  <span className="article-category">TECNOLOGIA</span>
                  <h3>{article.title}</h3>
                  <p>{article.content.substring(0, 100)}...</p>
                  <div className="article-meta">
                    <span>{article.author_name}</span>
                    <span>{new Date(article.created_at).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ArticleList;