import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-bracket">&lt;</span>M/
        <span className="logo-bracket">&gt;</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/articles">Artigos</Link>
      </div>

      <div className="navbar-auth">
        {isAuthenticated ? (
          <div className="user-menu">
            <button className="user-btn" onClick={() => setDropdown(!dropdown)}>
              {user?.name}
            </button>
            {dropdown && (
              <div className="dropdown">
                <Link to="/dashboard" onClick={() => setDropdown(false)}>Dashboard</Link>
                <Link to="/articles/create" onClick={() => setDropdown(false)}>Novo Artigo</Link>
                <button onClick={handleLogout}>Sair</button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="btn-login">Entrar</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;