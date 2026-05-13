// src/pages/Artisans.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { artisanAPI } from '../services/api';
import ArtisanCard from '../components/ArtisanCard';
import SkeletonCard from '../components/SkeletonCard';
import { FiSearch, FiFilter } from 'react-icons/fi';

const VILLES = ['Dakar','Thiès','Saint-Louis','Ziguinchor','Touba','Kaolack','Mbour','Rufisque'];
const METIERS = ['Plombier','Électricien','Menuisier','Mécanicien','Maçon','Peintre','Soudeur','Carreleur','Jardinier','Climaticien'];

export default function Artisans() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [artisans, setArtisans] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [total,    setTotal]    = useState(0);

  // Filtres (initialisés depuis l'URL)
  const [metier, setMetier] = useState(searchParams.get('metier')       || '');
  const [ville,  setVille]  = useState(searchParams.get('localisation') || '');
  const [dispo,  setDispo]  = useState('');

  useEffect(() => { fetchArtisans(); }, [metier, ville, dispo]);

  const fetchArtisans = async () => {
    try {
      setLoading(true);
      const params = {};
      if (metier) params.metier       = metier;
      if (ville)  params.localisation = ville;
      if (dispo)  params.disponible   = dispo === 'oui';
      const res = await artisanAPI.getAll(params);
      setArtisans(res.data.artisans);
      setTotal(res.data.count);
    } catch { setArtisans([]); }
    finally  { setLoading(false); }
  };

  const handleMetierChange = (v) => {
    setMetier(v);
    const p = new URLSearchParams();
    if (v)     p.set('metier', v);
    if (ville) p.set('localisation', ville);
    setSearchParams(p);
  };

  const reset = () => { setMetier(''); setVille(''); setDispo(''); setSearchParams({}); };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl mb-1">Tous les artisans</h1>
      <p className="text-gray-400 text-sm mb-8">Trouvez le professionnel qu'il vous faut</p>

      {/* ── Filtres ── */}
      <div className="card p-4 mb-8">
        <div className="flex items-center gap-2 mb-4 text-green-primary font-semibold text-sm">
          <FiFilter size={15}/> Filtrer les résultats
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Métier */}
          <div>
            <label className="label">Métier</label>
            <select value={metier} onChange={e => handleMetierChange(e.target.value)}
              className="input-field">
              <option value="">Tous les métiers</option>
              {METIERS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          {/* Ville */}
          <div>
            <label className="label">Ville</label>
            <select value={ville} onChange={e => setVille(e.target.value)} className="input-field">
              <option value="">Toutes les villes</option>
              {VILLES.map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          {/* Disponibilité */}
          <div>
            <label className="label">Disponibilité</label>
            <select value={dispo} onChange={e => setDispo(e.target.value)} className="input-field">
              <option value="">Tous</option>
              <option value="oui">Disponible</option>
              <option value="non">Indisponible</option>
            </select>
          </div>
          {/* Reset */}
          <div className="flex items-end">
            <button onClick={reset}
              className="w-full btn-outline text-sm py-2.5">
              Réinitialiser
            </button>
          </div>
        </div>
      </div>

      {/* ── Résultats ── */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-sm text-gray-500 font-medium">
          {loading ? '…' : `${total} artisan(s) trouvé(s)`}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : artisans.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg font-medium">Aucun artisan trouvé</p>
          <p className="text-sm mt-1">Essayez avec d'autres filtres</p>
          <button onClick={reset} className="btn-primary mt-6 text-sm">
            Voir tous les artisans
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fadeInUp">
          {artisans.map(a => <ArtisanCard key={a._id} artisan={a} />)}
        </div>
      )}
    </div>
  );
}
