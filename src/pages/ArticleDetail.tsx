import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './ArticleDetail.css';

interface Article {
  id: number;
  title: string;
  content: string;
  banner: string | null;
  author_name: string;
  author_id: number;
  created_at: string;
  updated_at: string;
}

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        console.error('Erro ao carregar artigo:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchArticle();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Deseja realmente excluir este artigo?')) return;
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      alert('Erro ao excluir o artigo.');
    }
  };

  if (loading) return <><Navbar /><p className="loading">Carregando...</p></>;
  if (!article) return <><Navbar /><p className="loading">Artigo não encontrado.</p></>;

  return (
    <>
      <Navbar />
      <div className="article-detail-page">
        <Link to="/articles" className="back-link">← Todos os Artigos</Link>

        <span className="article-tag">TECNOLOGIA</span>
        <h1>{article.title}</h1>

        <div className="article-author-row">
          <div className="author-avatar">{article.author_name?.[0]?.toUpperCase() || '?'}</div>
          <div>
            <p className="author-name">{article.author_name}</p>
            <p className="article-date">
              {new Date(article.created_at).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>

          {isAuthenticated && user?.id === article.author_id && (
            <div className="article-actions">
              <Link to={`/articles/edit/${article.id}`} className="btn-edit">Editar</Link>
              <button onClick={handleDelete} className="btn-delete">Excluir</button>
            </div>
          )}
        </div>

        {/* Banner */}
        {article.banner && (
          <div className="article-banner">
            <img 
              src={article.banner} 
              alt={article.title}
              loading="lazy"
              onError={(e) => {
                console.error('Falha ao carregar imagem:', article.banner);
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}

        <div className="article-content">
          {article.content.split('\n\n').map((paragraph, i) => (
            paragraph.trim() && <p key={i}>{paragraph.trim()}</p>
          ))}
        </div>
      </div>
    </>
  );
};

export default ArticleDetail;