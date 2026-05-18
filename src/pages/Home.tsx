import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import './Home.css';

interface Article {
  id: number;
  title: string;
  content: string;
  banner: string;
  author_name: string;
  created_at: string;
}

const Home = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    api.get('/articles').then(res => setArticles(res.data));
  }, []);

  const featured = articles.slice(0, 4);
  const recent = articles.slice(4, 7);

  return (
    <>
      <Navbar />

      <section className="hero">
        <p className="hero-tag">TECNOLOGIA</p>
        <h1>Explore o Futuro da <span>Tecnologia</span></h1>
        <p className="hero-sub">Artigos sobre IA, desenvolvimento, DevOps e as últimas tendências tecnológicas</p>
        <Link to="/articles" className="hero-btn">Ver todos os artigos</Link>
      </section>

      <div className="home-content">
        {featured.length > 0 && (
          <section className="section">
            <div className="section-header">
              <h2>Artigos em Destaque</h2>
              <Link to="/articles">Ver todos</Link>
            </div>
            <div className="featured-grid">
              {featured.map(article => (
                <Link to={`/articles/${article.id}`} key={article.id} className="featured-card">
                  <div className="featured-banner">
                    {article.banner
                      ? <img src={`data:image/jpeg;base64,${article.banner.replace(/\n/g, '')}`} alt={article.title} />
                      : <div className="banner-placeholder">Lorem ipsum</div>
                    }
                  </div>
                  <div className="featured-body">
                    <span className="article-tag">TECNOLOGIA</span>
                    <h3>{article.title}</h3>
                    <p>{article.content.substring(0, 80)}...</p>
                    <div className="article-meta">
                      <span>{article.author_name}</span>
                      <span>{new Date(article.created_at).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {recent.length > 0 && (
          <section className="section">
            <div className="section-header">
              <h2>Artigos Recentes</h2>
              <Link to="/articles">Ver todos</Link>
            </div>
            <div className="recent-grid">
              {recent.map(article => (
                <Link to={`/articles/${article.id}`} key={article.id} className="recent-card">
                  <div className="recent-banner">
                    {article.banner
                      ? <img src={`data:image/jpeg;base64,${article.banner.replace(/\n/g, '')}`} alt={article.title} />
                      : <div className="banner-placeholder">Lorem ipsum</div>
                    }
                  </div>
                  <div className="recent-body">
                    <span className="article-tag">TECNOLOGIA</span>
                    <h3>{article.title}</h3>
                    <p>{article.content.substring(0, 80)}...</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="newsletter">
          <h2>Newsletter Semanal</h2>
          <p>Receba os melhores artigos diretamente no seu email</p>
          <div className="newsletter-form">
            <input type="email" placeholder="seu@email.com" />
            <button>Inscrever</button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;