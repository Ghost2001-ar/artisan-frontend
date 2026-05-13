// src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'client' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) { setError('Remplissez tous les champs.'); return; }
    if (form.password.length < 6) { setError('Mot de passe : minimum 6 caractères.'); return; }
    try {
      setLoading(true);
      const user = await register(form);
      if (user.role === 'artisan') navigate('/mon-profil');
      else navigate('/');
    } catch (e) {
      setError(e.response?.data?.message || 'Erreur lors de l\'inscription.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md animate-fadeInUp">
        <div className="card p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">✨</div>
            <h1 className="font-display text-3xl">Inscription</h1>
            <p className="text-gray-400 text-sm mt-1">Rejoignez la communauté Jokko Services</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-sm font-medium px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Nom complet</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Prénom Nom" className="input-field"/>
            </div>
            <div>
              <label className="label">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="vous@email.com" className="input-field"/>
            </div>
            <div>
              <label className="label">Mot de passe (min. 6 caractères)</label>
              <input name="password" type="password" value={form.password} onChange={handleChange}
                placeholder="••••••" className="input-field"/>
            </div>
            <div>
              <label className="label">Vous êtes</label>
              <select name="role" value={form.role} onChange={handleChange} className="input-field">
                <option value="client">🙋 Client — je cherche un artisan</option>
                <option value="artisan">🔨 Artisan — je propose mes services</option>
              </select>
            </div>

            {/* Badge rôle */}
            <div className={`rounded-xl p-3 text-sm font-medium
              ${form.role === 'artisan' ? 'bg-green-light text-green-primary' : 'bg-blue-50 text-blue-700'}`}>
              {form.role === 'artisan'
                ? '🔨 Après inscription, complétez votre profil artisan pour être visible.'
                : '🙋 En tant que client, vous pourrez contacter des artisans et laisser des avis.'}
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-60">
              {loading ? 'Création…' : 'Créer mon compte'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Déjà inscrit ?{' '}
            <Link to="/login" className="text-green-primary font-bold hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
