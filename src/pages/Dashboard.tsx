import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

interface Article {
  id: number;
  title: string;
  created_at: string;
}

const Dashboard = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/articles').then(res => setArticles(res.data));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Deseja excluir este artigo?')) return;
    await api.delete(`/articles/${id}`);
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Bem-vindo, {user?.name}!</p>
          </div>
          <Link to="/articles/create" className="btn-new">+ Novo Artigo</Link>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-number">{articles.length}</span>
            <span className="stat-label">Total de Artigos</span>
          </div>
        </div>

        <h2>Meus Artigos</h2>
        <div className="dashboard-list">
          {articles.map(article => (
            <div key={article.id} className="dashboard-item">
              <div>
                <h3>{article.title}</h3>
                <p>{new Date(article.created_at).toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="dashboard-item-actions">
                <button onClick={() => navigate(`/articles/edit/${article.id}`)} className="btn-edit-sm">Editar</button>
                <button onClick={() => handleDelete(article.id)} className="btn-delete-sm">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;