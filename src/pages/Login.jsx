// src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login }    = useAuth();
  const navigate     = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Remplissez tous les champs.'); return; }
    try {
      setLoading(true);
      const user = await login(form.email, form.password);
      if (user.role === 'admin')   navigate('/dashboard');
      else if (user.role === 'artisan') navigate('/mon-profil');
      else navigate('/');
    } catch (e) {
      setError(e.response?.data?.message || 'Email ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="card p-8 animate-fadeInUp">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🔑</div>
            <h1 className="font-display text-3xl">Connexion</h1>
            <p className="text-gray-400 text-sm mt-1">Accédez à votre espace Jokko Services</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-sm font-medium px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email</label>
              <input name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="vous@email.com" className="input-field"/>
            </div>
            <div>
              <label className="label">Mot de passe</label>
              <input name="password" type="password" value={form.password}
                onChange={handleChange} placeholder="••••••" className="input-field"/>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-60">
              {loading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-green-primary font-bold hover:underline">S'inscrire</Link>
          </p>
        </div>

        {/* Compte demo */}
        <div className="mt-4 card p-4 bg-gold-light border-gold/30 text-sm text-gold-dark">
          <p className="font-semibold mb-1">🧪 Comptes de démonstration</p>
          <p>Admin : <code>admin@jokko.sn</code> / <code>admin123</code></p>
          <p>Client : <code>client@jokko.sn</code> / <code>123456</code></p>
        </div>
      </div>
    </div>
  );
}
