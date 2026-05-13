// src/pages/ArtisanDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { artisanAPI, reviewAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiMapPin, FiPhone, FiStar } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

function Stars({ note, interactive = false, onSelect }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <button key={i} type="button"
          className={`text-2xl transition-colors ${interactive ? 'cursor-pointer' : 'cursor-default'}
            ${i <= (hover || note) ? 'star-filled' : 'star-empty'}`}
          onClick={() => interactive && onSelect(i)}
          onMouseEnter={() => interactive && setHover(i)}
          onMouseLeave={() => interactive && setHover(0)}>
          ★
        </button>
      ))}
    </div>
  );
}

export default function ArtisanDetail() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { user }     = useAuth();

  const [artisan,    setArtisan]    = useState(null);
  const [reviews,    setReviews]    = useState([]);
  const [loading,    setLoading]    = useState(true);

  // Formulaire avis
  const [note,       setNote]       = useState(0);
  const [commentaire,setCommentaire]= useState('');
  const [sending,    setSending]    = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [aRes, rRes] = await Promise.all([
        artisanAPI.getById(id),
        reviewAPI.getByArtisan(id),
      ]);
      setArtisan(aRes.data.artisan);
      setReviews(rRes.data.reviews);
    } catch (e) {
      toast.error('Artisan introuvable');
      navigate('/artisans');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    toast(`📞 ${artisan.telephone}`);
    window.open(`tel:${artisan.telephone}`);
  };

  const handleWhatsApp = () => {
    const num = artisan.telephone.replace(/\s/g, '').replace('+', '');
    const msg = encodeURIComponent(`Bonjour, je vous contacte via Jokko Services. Êtes-vous disponible ?`);
    window.open(`https://wa.me/${num}?text=${msg}`, '_blank');
  };

  const submitReview = async () => {
    if (!user)          return toast.error('Connectez-vous pour laisser un avis');
    if (!note)          return toast.error('Choisissez une note (1 à 5 étoiles)');
    if (!commentaire.trim()) return toast.error('Écrivez un commentaire');
    try {
      setSending(true);
      await reviewAPI.create({ artisanId: id, note, commentaire });
      toast.success('✅ Avis ajouté !');
      setNote(0); setCommentaire('');
      fetchData();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur lors de l\'envoi');
    } finally {
      setSending(false);
    }
  };

  const deleteReview = async (reviewId) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    try {
      await reviewAPI.delete(reviewId);
      toast.success('Avis supprimé');
      fetchData();
    } catch { toast.error('Impossible de supprimer'); }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-10 h-10 border-4 border-green-primary border-t-transparent rounded-full animate-spin"/>
    </div>
  );
  if (!artisan) return null;

  const photoUrl = artisan.photo
    ? `${process.env.REACT_APP_API_URL?.replace('/api','') || 'http://localhost:5000'}${artisan.photo}`
    : null;
  const avgNote = reviews.length
    ? (reviews.reduce((s, r) => s + r.note, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fadeInUp">
      {/* Retour */}
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-green-primary font-semibold text-sm mb-6 hover:underline">
        <FiArrowLeft /> Retour
      </button>

      {/* ── Carte profil ── */}
      <div className="card overflow-hidden mb-6">
        {/* Bannière */}
        <div className="relative h-32 bg-gradient-to-br from-green-primary to-green-mid">
          {photoUrl && (
            <img src={photoUrl} alt="" className="w-full h-full object-cover opacity-40"/>
          )}
          <span className={`absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-full
            ${artisan.disponible ? 'badge-green' : 'badge-red'}`}>
            {artisan.disponible ? '✅ Disponible' : '❌ Indisponible'}
          </span>
          {/* Avatar */}
          <div className="absolute -bottom-10 left-6 w-20 h-20 rounded-full border-4 border-white
                          bg-gold-light flex items-center justify-center text-4xl shadow-md">
            {photoUrl
              ? <img src={photoUrl} alt="" className="w-full h-full object-cover rounded-full"/>
              : '👷'}
          </div>
        </div>

        <div className="pt-14 px-6 pb-6">
          <div className="flex flex-wrap justify-between items-start gap-3">
            <div>
              <h1 className="font-display text-2xl">{artisan.user?.name}</h1>
              <p className="text-green-primary font-semibold text-base mt-0.5">{artisan.metier}</p>
            </div>
            <div className="flex items-center gap-2">
              <Stars note={parseFloat(avgNote)} />
              <span className="text-sm font-bold text-gray-700">{avgNote > 0 ? avgNote : 'Nouveau'}</span>
              <span className="text-xs text-gray-400">({reviews.length} avis)</span>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-4 leading-relaxed">{artisan.description || 'Pas de description.'}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="badge-gold">📍 {artisan.localisation}</span>
            <span className="badge-gold">📞 {artisan.telephone}</span>
            <span className="badge-gold">⭐ {reviews.length} avis</span>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button onClick={handleCall}
              className="flex items-center justify-center gap-2 bg-green-primary text-white
                         font-semibold py-3 rounded-xl hover:bg-green-dark transition-colors">
              <FiPhone /> Appeler
            </button>
            <button onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white
                         font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity">
              <FaWhatsapp size={18}/> WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* ── Avis ── */}
      <div className="card p-6 mb-6">
        <h2 className="font-bold text-lg mb-1">Avis clients</h2>

        {/* Moyenne */}
        {reviews.length > 0 && (
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl font-extrabold text-gold">{avgNote}</span>
            <div>
              <Stars note={parseFloat(avgNote)} />
              <p className="text-xs text-gray-400 mt-1">{reviews.length} avis vérifiés</p>
            </div>
          </div>
        )}

        {/* Liste */}
        {reviews.length === 0 ? (
          <p className="text-gray-400 text-sm py-4">Aucun avis pour le moment. Soyez le premier !</p>
        ) : (
          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r._id} className="flex gap-3 pt-4 border-t border-gray-50">
                <div className="w-9 h-9 min-w-[36px] rounded-full bg-green-light flex items-center
                                justify-center text-xs font-bold text-green-primary">
                  {r.client?.name?.substring(0,2).toUpperCase() || '??'}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-sm">{r.client?.name}</p>
                      <Stars note={r.note} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-300">
                        {new Date(r.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                      {(user?._id === r.client?._id || user?.role === 'admin') && (
                        <button onClick={() => deleteReview(r._id)}
                          className="text-xs text-red-400 hover:text-red-600">✕</button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">{r.commentaire}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Formulaire */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <h3 className="font-semibold text-base mb-4">Laisser un avis</h3>
          {!user ? (
            <p className="text-sm text-gray-400">
              <button onClick={() => navigate('/login')}
                className="text-green-primary font-bold hover:underline">Connectez-vous</button>
              {' '}pour laisser un avis.
            </p>
          ) : (
            <div>
              <div className="mb-3">
                <label className="label">Note</label>
                <Stars note={note} interactive onSelect={setNote}/>
              </div>
              <div className="mb-4">
                <label className="label">Commentaire</label>
                <textarea
                  value={commentaire}
                  onChange={e => setCommentaire(e.target.value)}
                  maxLength={300}
                  placeholder="Votre expérience avec cet artisan…"
                  className="input-field resize-none h-24"
                />
                <p className="text-xs text-gray-300 text-right mt-1">{commentaire.length}/300</p>
              </div>
              <button onClick={submitReview} disabled={sending}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                {sending ? 'Envoi…' : '✉️ Envoyer mon avis'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
