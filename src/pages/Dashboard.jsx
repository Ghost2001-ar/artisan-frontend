// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { artisanAPI, reviewAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FiTrash2, FiToggleLeft, FiToggleRight, FiUsers, FiStar, FiMapPin } from 'react-icons/fi';

export default function Dashboard() {
  const [artisans, setArtisans] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [stats,    setStats]    = useState({ total:0, dispo:0, villes:0, avis:0 });
  const [search,   setSearch]   = useState('');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const res = await artisanAPI.getAll();
      const list = res.data.artisans;
      setArtisans(list);
      const villes = new Set(list.map(a => a.localisation)).size;
      const avis   = list.reduce((s, a) => s + a.nombreAvis, 0);
      setStats({ total: list.length, dispo: list.filter(a => a.disponible).length, villes, avis });
    } catch { toast.error('Erreur de chargement'); }
    finally   { setLoading(false); }
  };

  const toggleDispo = async (artisan) => {
    try {
      const fd = new FormData();
      fd.append('disponible', !artisan.disponible);
      await artisanAPI.update(artisan._id, fd);
      toast.success('Statut mis à jour');
      fetchAll();
    } catch { toast.error('Erreur'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet artisan définitivement ?')) return;
    try {
      await artisanAPI.delete(id);
      toast.success('✅ Artisan supprimé');
      fetchAll();
    } catch { toast.error('Erreur de suppression'); }
  };

  const filtered = artisans.filter(a =>
    a.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.metier?.toLowerCase().includes(search.toLowerCase()) ||
    a.localisation?.toLowerCase().includes(search.toLowerCase())
  );

  const STAT_CARDS = [
    { icon:'🔨', label:'Artisans inscrits', value: stats.total,  color:'bg-green-light text-green-primary' },
    { icon:'✅', label:'Disponibles',        value: stats.dispo,  color:'bg-emerald-50 text-emerald-700' },
    { icon:'📍', label:'Villes couvertes',   value: stats.villes, color:'bg-blue-50 text-blue-700' },
    { icon:'⭐', label:'Avis reçus',         value: stats.avis,   color:'bg-gold-light text-gold-dark' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 animate-fadeInUp">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl">🛡️ Dashboard Admin</h1>
          <p className="text-gray-400 text-sm mt-1">Gestion de la plateforme Jokko Services</p>
        </div>
        <button onClick={fetchAll}
          className="btn-outline text-sm px-4 py-2">
          🔄 Actualiser
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STAT_CARDS.map(c => (
          <div key={c.label} className={`card p-5 text-center ${c.color}`}>
            <div className="text-3xl mb-1">{c.icon}</div>
            <div className="text-3xl font-extrabold">{c.value}</div>
            <div className="text-xs font-medium mt-1 opacity-80">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Tableau */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
          <h2 className="font-bold text-lg">Gestion des artisans</h2>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Rechercher…" className="input-field w-full sm:w-56 text-sm py-2"/>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-green-primary border-t-transparent rounded-full animate-spin"/>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-green-primary text-white text-left">
                  <th className="px-4 py-3 font-semibold">Artisan</th>
                  <th className="px-4 py-3 font-semibold">Métier</th>
                  <th className="px-4 py-3 font-semibold">Ville</th>
                  <th className="px-4 py-3 font-semibold">Note</th>
                  <th className="px-4 py-3 font-semibold">Statut</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => (
                  <tr key={a._id}
                    className={`border-b border-gray-50 hover:bg-gray-50 transition-colors
                                ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-900">{a.user?.name}</div>
                      <div className="text-xs text-gray-400">{a.user?.email}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{a.metier}</td>
                    <td className="px-4 py-3 text-gray-600">
                      <span className="flex items-center gap-1"><FiMapPin size={12}/>{a.localisation}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gold font-bold">
                        {a.noteMoyenne > 0 ? `★ ${a.noteMoyenne}` : '—'}
                      </span>
                      <span className="text-xs text-gray-400 ml-1">({a.nombreAvis})</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={a.disponible ? 'badge-green' : 'badge-red'}>
                        {a.disponible ? 'Disponible' : 'Indisponible'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleDispo(a)} title="Changer statut"
                          className={`p-1.5 rounded-lg transition-colors
                            ${a.disponible
                              ? 'bg-red-50 text-red-500 hover:bg-red-100'
                              : 'bg-green-light text-green-primary hover:bg-green-light'}`}>
                          {a.disponible ? <FiToggleRight size={18}/> : <FiToggleLeft size={18}/>}
                        </button>
                        <button onClick={() => handleDelete(a._id)} title="Supprimer"
                          className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors">
                          <FiTrash2 size={16}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-10 text-gray-400">Aucun résultat</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        <div className="p-4 text-xs text-gray-400 border-t border-gray-50">
          {filtered.length} artisan(s) affiché(s) sur {artisans.length} au total
        </div>
      </div>
    </div>
  );
}
