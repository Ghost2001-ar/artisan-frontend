// src/components/ArtisanCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';

const METIER_ICONS = {
  Plombier:'🔧', Électricien:'⚡', Menuisier:'🪚', Mécanicien:'🔩',
  Maçon:'🧱', Peintre:'🎨', Soudeur:'🔥', Carreleur:'🪟',
  Jardinier:'🌿', Climaticien:'❄️',
};

function Stars({ note }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.round(note) ? 'star-filled' : 'star-empty'}>★</span>
      ))}
    </div>
  );
}

export default function ArtisanCard({ artisan }) {
  const navigate = useNavigate();
  const icon = METIER_ICONS[artisan.metier] || '🔨';
  const photoUrl = artisan.photo
    ? `${process.env.REACT_APP_API_URL?.replace('/api','') || 'http://localhost:5000'}${artisan.photo}`
    : null;

  const handleCall = (e) => {
    e.stopPropagation();
    toast(`📞 Appel vers ${artisan.user?.name} (${artisan.telephone})`);
    window.open(`tel:${artisan.telephone}`);
  };

  const handleWhatsApp = (e) => {
    e.stopPropagation();
    const num = artisan.telephone.replace(/\s/g, '').replace('+', '');
    const msg = encodeURIComponent(
      `Bonjour, je vous contacte via Jokko Services. Êtes-vous disponible ?`
    );
    toast.success(`💬 Ouverture WhatsApp`);
    window.open(`https://wa.me/${num}?text=${msg}`, '_blank');
  };

  return (
    <div
      className="card overflow-hidden cursor-pointer group transition-all duration-200
                 hover:border-green-primary hover:shadow-md hover:-translate-y-1"
      onClick={() => navigate(`/artisans/${artisan._id}`)}
    >
      {/* Photo / Bannière */}
      <div className="relative h-36 bg-gradient-to-br from-green-light to-gold-light
                      flex items-center justify-center overflow-hidden">
        {photoUrl ? (
          <img src={photoUrl} alt={artisan.user?.name}
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
        ) : (
          <span className="text-5xl">{icon}</span>
        )}

        {/* Badge disponibilité */}
        <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full
          ${artisan.disponible ? 'badge-green' : 'badge-red'}`}>
          {artisan.disponible ? '✅ Disponible' : '❌ Indisponible'}
        </span>
      </div>

      {/* Infos */}
      <div className="p-4">
        <h3 className="font-bold text-base text-gray-900">{artisan.user?.name}</h3>
        <p className="text-green-primary font-semibold text-sm mb-2">{artisan.metier}</p>

        <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
          <FiMapPin size={12} /> {artisan.localisation}
        </div>

        {/* Note */}
        <div className="flex items-center gap-2 mb-4">
          <Stars note={artisan.noteMoyenne} />
          <span className="text-xs text-gray-500">
            {artisan.noteMoyenne > 0 ? artisan.noteMoyenne.toFixed(1) : 'Nouveau'}{' '}
            ({artisan.nombreAvis} avis)
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2">
          <button onClick={handleCall}
            className="flex items-center justify-center gap-1 bg-green-primary text-white
                       text-xs font-semibold py-2 rounded-lg hover:bg-green-dark transition-colors">
            <FiPhone size={12} /> Appel
          </button>
          <button onClick={handleWhatsApp}
            className="flex items-center justify-center gap-1 bg-[#25D366] text-white
                       text-xs font-semibold py-2 rounded-lg hover:opacity-90 transition-opacity">
            <FaWhatsapp size={13} /> WhatsApp
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(`/artisans/${artisan._id}`); }}
            className="text-xs font-semibold py-2 rounded-lg border border-gold text-gold-dark
                       bg-gold-light hover:bg-gold hover:text-white transition-colors">
            Profil
          </button>
        </div>
      </div>
    </div>
  );
}
