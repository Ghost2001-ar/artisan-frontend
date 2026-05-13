// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-green-primary sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-display text-2xl text-white">
          🔨 Jokko<span className="text-gold">Services</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink to="/"         active={isActive('/')}>Accueil</NavLink>
          <NavLink to="/artisans" active={isActive('/artisans')}>Artisans</NavLink>

          {user?.role === 'admin' && (
            <NavLink to="/dashboard" active={isActive('/dashboard')}>Dashboard</NavLink>
          )}
          {user?.role === 'artisan' && (
            <NavLink to="/mon-profil" active={isActive('/mon-profil')}>Mon profil</NavLink>
          )}

          {user ? (
            <div className="flex items-center gap-3 ml-2">
              <div className="flex items-center gap-2 text-white text-sm">
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center
                                font-bold text-green-primary text-xs">
                  {user.name.substring(0, 2).toUpperCase()}
                </div>
                <span>{user.name.split(' ')[0]}</span>
              </div>
              <button onClick={handleLogout}
                className="flex items-center gap-1 text-white/70 hover:text-white text-sm transition-colors">
                <FiLogOut size={14} /> Déco
              </button>
            </div>
          ) : (
            <div className="flex gap-2 ml-2">
              <Link to="/login"
                className="text-white border border-white/30 px-4 py-1.5 rounded-full text-sm hover:bg-white/10 transition-colors">
                Connexion
              </Link>
              <Link to="/register"
                className="bg-gold text-green-primary font-semibold px-4 py-1.5 rounded-full text-sm hover:bg-gold-dark hover:text-white transition-colors">
                Inscription
              </Link>
            </div>
          )}
        </div>

        {/* Mobile burger */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-dark px-4 pb-4 flex flex-col gap-2 animate-fadeInUp">
          <MobileLink to="/"         onClick={() => setMenuOpen(false)}>Accueil</MobileLink>
          <MobileLink to="/artisans" onClick={() => setMenuOpen(false)}>Artisans</MobileLink>
          {user?.role === 'admin'   && <MobileLink to="/dashboard"  onClick={() => setMenuOpen(false)}>Dashboard</MobileLink>}
          {user?.role === 'artisan' && <MobileLink to="/mon-profil" onClick={() => setMenuOpen(false)}>Mon profil</MobileLink>}
          {user ? (
            <button onClick={handleLogout}
              className="text-left text-white/70 py-2 text-sm border-t border-white/10 mt-1 pt-3">
              Se déconnecter
            </button>
          ) : (
            <div className="flex gap-2 border-t border-white/10 mt-1 pt-3">
              <Link to="/login"    onClick={() => setMenuOpen(false)} className="flex-1 text-center border border-white/30 text-white px-4 py-2 rounded-xl text-sm">Connexion</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center bg-gold text-green-primary font-bold px-4 py-2 rounded-xl text-sm">Inscription</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

function NavLink({ to, active, children }) {
  return (
    <Link to={to}
      className={`text-sm px-4 py-1.5 rounded-full transition-colors font-medium
        ${active ? 'bg-gold text-green-primary font-bold' : 'text-white hover:bg-white/10'}`}>
      {children}
    </Link>
  );
}

function MobileLink({ to, onClick, children }) {
  return (
    <Link to={to} onClick={onClick}
      className="text-white py-2 text-sm border-b border-white/10">
      {children}
    </Link>
  );
}
