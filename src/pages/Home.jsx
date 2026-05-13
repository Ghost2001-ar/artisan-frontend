// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { artisanAPI } from '../services/api';
import ArtisanCard from '../components/ArtisanCard';
import SkeletonCard from '../components/SkeletonCard';

const METIERS = [
  { name: 'Plombier',     icon: '🔧' },
  { name: 'Électricien',  icon: '⚡' },
  { name: 'Menuisier',    icon: '🪚' },
  { name: 'Mécanicien',   icon: '🔩' },
  { name: 'Maçon',        icon: '🧱' },
  { name: 'Peintre',      icon: '🎨' },
  { name: 'Soudeur',      icon: '🔥' },
  { name: 'Carreleur',    icon: '🪟' },
  { name: 'Jardinier',    icon: '🌿' },
  { name: 'Climaticien',  icon: '❄️' },
];

const VILLES = ['Dakar','Thiès','Saint-Louis','Ziguinchor','Touba','Kaolack','Mbour','Rufisque'];

export default function Home() {
  const navigate = useNavigate();
  const [searchMetier, setSearchMetier] = useState('');
  const [searchVille,  setSearchVille]  = useState('');
  const [artisans,     setArtisans]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [activeMetier, setActiveMetier] = useState('');

  useEffect(() => { fetchFeatured(); }, []);

  const fetchFeatured = async () => {
    try {
      setLoading(true);
      const res = await artisanAPI.getAll();
      setArtisans(res.data.artisans.slice(0, 6));
    } catch { setArtisans([]); }
    finally  { setLoading(false); }
  };

  const fetchByMetier = async (metier) => {
    try {
      setLoading(true);
      const m = activeMetier === metier ? '' : metier;
      setActiveMetier(m);
      const res = await artisanAPI.getAll(m ? { metier: m } : {});
      setArtisans(res.data.artisans.slice(0, 6));
    } catch { setArtisans([]); }
    finally  { setLoading(false); }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchMetier) params.set('metier', searchMetier);
    if (searchVille)  params.set('localisation', searchVille);
    navigate(`/artisans?${params.toString()}`);
  };

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-green-primary via-green-mid to-green-dark
                          overflow-hidden py-20 px-4 text-center">
        {/* motif de fond */}
        <div className="absolute inset-0 opacity-5"
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")` }}/>

        <div className="relative max-w-2xl mx-auto">
          <span className="inline-block bg-gold/20 border border-gold/40 text-gold
                           text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase">
            🇸🇳 Sénégal · Plateforme N°1
          </span>

          <h1 className="font-display text-4xl md:text-5xl text-white leading-tight mb-4">
            Trouvez les meilleurs<br/>
            <span className="text-gold">artisans locaux</span>
          </h1>
          <p className="text-white/75 text-lg mb-10 max-w-md mx-auto">
            Plombiers, électriciens, menuisiers… Connectez-vous aux artisans de confiance près de chez vous.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl max-w-xl mx-auto">
            <input
              value={searchMetier}
              onChange={e => setSearchMetier(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Ex: Plombier, Électricien…"
              className="flex-1 px-4 py-2.5 text-sm outline-none rounded-xl text-gray-800 bg-transparent"
            />
            <select
              value={searchVille}
              onChange={e => setSearchVille(e.target.value)}
              className="flex-1 px-4 py-2.5 text-sm outline-none rounded-xl text-gray-600
                         border-l border-gray-100 bg-transparent"
            >
              <option value="">📍 Toutes les villes</option>
              {VILLES.map(v => <option key={v}>{v}</option>)}
            </select>
            <button onClick={handleSearch}
              className="bg-gold text-green-primary font-bold px-6 py-2.5 rounded-xl
                         hover:bg-gold-dark hover:text-white transition-colors whitespace-nowrap">
              Rechercher
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="relative flex justify-center gap-12 mt-14">
          {[['120+','Artisans'],['8','Villes'],['500+','Clients satisfaits']].map(([n,l]) => (
            <div key={l} className="text-center text-white">
              <strong className="block text-3xl font-bold text-gold">{n}</strong>
              <span className="text-sm opacity-70">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── MÉTIERS ── */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="font-display text-3xl mb-2">Choisir un métier</h2>
        <p className="text-gray-400 text-sm mb-8">Cliquez pour filtrer les artisans</p>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
          {METIERS.map(m => (
            <button key={m.name} onClick={() => fetchByMetier(m.name)}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center
                          transition-all duration-200 hover:-translate-y-1
                          ${activeMetier === m.name
                            ? 'border-green-primary bg-green-light shadow-md'
                            : 'border-gray-100 bg-white hover:border-green-primary hover:bg-green-light'}`}>
              <span className="text-2xl">{m.icon}</span>
              <span className="text-[11px] font-semibold text-gray-700 leading-tight">{m.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── ARTISANS EN VEDETTE ── */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl">
            {activeMetier ? `${activeMetier}s disponibles` : 'Artisans en vedette'}
          </h2>
          <button onClick={() => navigate('/artisans')}
            className="text-green-primary text-sm font-semibold hover:underline">
            Voir tous →
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : artisans.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p>Aucun artisan trouvé pour ce métier.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {artisans.map(a => <ArtisanCard key={a._id} artisan={a} />)}
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-green-primary text-white/60 text-center py-8 text-sm">
        <strong className="text-gold">🔨 Jokko Services</strong> · La plateforme des artisans du Sénégal · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
