// src/pages/MonProfil.jsx
import React, { useState, useEffect } from 'react';
import { artisanAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const METIERS  = ['Plombier','Électricien','Menuisier','Mécanicien','Maçon','Peintre','Soudeur','Carreleur','Jardinier','Climaticien'];
const VILLES   = ['Dakar','Thiès','Saint-Louis','Ziguinchor','Touba','Kaolack','Mbour','Rufisque'];

export default function MonProfil() {
  const { user } = useAuth();
  const [artisan,  setArtisan]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);
  const [preview,  setPreview]  = useState(null);

  const [form, setForm] = useState({
    metier: 'Plombier', localisation: 'Dakar',
    telephone: '', description: '', disponible: true,
  });
  const [photo, setPhoto] = useState(null);

  useEffect(() => { fetchMyProfil(); }, []);

  const fetchMyProfil = async () => {
    try {
      setLoading(true);
      const res = await artisanAPI.getAll();
      const mine = res.data.artisans.find(a => a.user?._id === user?.id || a.user?.id === user?.id);
      if (mine) {
        setArtisan(mine);
        setForm({
          metier:       mine.metier,
          localisation: mine.localisation,
          telephone:    mine.telephone,
          description:  mine.description || '',
          disponible:   mine.disponible,
        });
        if (mine.photo) {
          setPreview(`${process.env.REACT_APP_API_URL?.replace('/api','') || 'http://localhost:5000'}${mine.photo}`);
        }
      }
    } catch { toast.error('Erreur de chargement'); }
    finally   { setLoading(false); }
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) { toast.error('Photo max 20 MB'); return; }
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.telephone.trim()) { toast.error('Téléphone obligatoire'); return; }
    try {
      setSaving(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);

      if (artisan) {
        await artisanAPI.update(artisan._id, fd);
        toast.success('✅ Profil mis à jour !');
      } else {
        await artisanAPI.create(fd);
        toast.success('✅ Profil artisan créé !');
      }
      fetchMyProfil();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur serveur');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-10 h-10 border-4 border-green-primary border-t-transparent rounded-full animate-spin"/>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-fadeInUp">
      <h1 className="font-display text-3xl mb-1">Mon profil artisan</h1>
      <p className="text-gray-400 text-sm mb-8">
        {artisan ? 'Modifiez vos informations visibles par les clients' : 'Créez votre profil pour être visible'}
      </p>

      {/* Aperçu photo */}
      <div className="card p-6 mb-6 flex items-center gap-5">
        <div className="w-20 h-20 rounded-full bg-green-light flex items-center justify-center overflow-hidden shrink-0">
          {preview
            ? <img src={preview} alt="" className="w-full h-full object-cover"/>
            : <span className="text-4xl">👷</span>}
        </div>
        <div>
          <p className="font-semibold text-gray-800 mb-1">{user?.name}</p>
          <p className="text-sm text-gray-400 mb-3">Photo de profil (JPG, PNG, WEBP, max 20 MB)</p>
          <label className="btn-outline text-sm cursor-pointer px-4 py-2">
            📷 Changer la photo
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto}/>
          </label>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="card p-6 space-y-5">

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Métier *</label>
            <select name="metier" value={form.metier} onChange={handleChange} className="input-field">
              {METIERS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Ville *</label>
            <select name="localisation" value={form.localisation} onChange={handleChange} className="input-field">
              {VILLES.map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="label">Téléphone *</label>
          <input name="telephone" value={form.telephone} onChange={handleChange}
            placeholder="+221 77 000 00 00" className="input-field"/>
        </div>

        <div>
          <label className="label">Description (max 500 caractères)</label>
          <textarea name="description" value={form.description} onChange={handleChange}
            maxLength={500} rows={4} placeholder="Décrivez vos services, votre expérience, vos tarifs…"
            className="input-field resize-none"/>
          <p className="text-xs text-gray-300 text-right mt-1">{form.description.length}/500</p>
        </div>

        {/* Toggle disponibilité */}
        <div>
          <label className="label">Disponibilité</label>
          <label className="flex items-center gap-3 cursor-pointer w-fit">
            <div className="relative">
              <input type="checkbox" name="disponible" checked={form.disponible}
                onChange={handleChange} className="sr-only peer"/>
              <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-green-primary
                              transition-colors duration-200"/>
              <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow
                              transition-transform duration-200 peer-checked:translate-x-5"/>
            </div>
            <span className={`font-semibold text-sm ${form.disponible ? 'text-green-primary' : 'text-red-500'}`}>
              {form.disponible ? '✅ Disponible' : '❌ Indisponible'}
            </span>
          </label>
        </div>

        {artisan && (
          <div className="bg-green-light rounded-xl p-4 text-sm text-green-primary">
            <p className="font-semibold mb-1">📊 Mes statistiques</p>
            <p>Note moyenne : <strong>⭐ {artisan.noteMoyenne > 0 ? artisan.noteMoyenne : 'Pas encore noté'}</strong></p>
            <p>Nombre d'avis : <strong>{artisan.nombreAvis}</strong></p>
          </div>
        )}

        <button type="submit" disabled={saving}
          className="btn-primary w-full py-3 text-base disabled:opacity-60">
          {saving ? 'Enregistrement…' : artisan ? '💾 Mettre à jour' : '🚀 Créer mon profil'}
        </button>
      </form>
    </div>
  );
}
