import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOuvert, setMenuOuvert] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          Congo<span className="text-yellow-400">Talent</span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-yellow-400 transition">Accueil</Link>
          {user ? (
            <>
              <Link to="/messages" className="hover:text-yellow-400 transition">
                💬 Messages
              </Link>
              <Link to={`/profile/${user.id}`} className="hover:text-yellow-400 transition">
                Mon Profil
              </Link>
              <button
                onClick={handleLogout}
                className="bg-yellow-400 text-green-900 px-4 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-yellow-400 transition">Connexion</Link>
              <Link
                to="/register"
                className="bg-yellow-400 text-green-900 px-4 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
              >
                S'inscrire
              </Link>
            </>
          )}
        </div>

        {/* Menu mobile */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          ☰
        </button>
      </div>

      {/* Menu mobile ouvert */}
      {menuOuvert && (
        <div className="md:hidden bg-green-800 px-4 py-3 flex flex-col gap-3">
          <Link to="/" onClick={() => setMenuOuvert(false)}>Accueil</Link>
          {user ? (
            <>
              <Link to="/messages" onClick={() => setMenuOuvert(false)}>💬 Messages</Link>
              <Link to={`/profile/${user.id}`} onClick={() => setMenuOuvert(false)}>Mon Profil</Link>
              <button onClick={handleLogout} className="text-left text-yellow-400">Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOuvert(false)}>Connexion</Link>
              <Link to="/register" onClick={() => setMenuOuvert(false)}>S'inscrire</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;