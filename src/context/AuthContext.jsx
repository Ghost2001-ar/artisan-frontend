// src/context/AuthContext.jsx
// Gestion globale de l'authentification (état partagé dans toute l'app)

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true); // Vérification au démarrage

  // Au démarrage : récupérer l'utilisateur depuis le localStorage
  useEffect(() => {
    const token    = localStorage.getItem('jokko_token');
    const savedUser = localStorage.getItem('jokko_user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      // Vérifier que le token est encore valide
      authAPI.getMe()
        .then(res => setUser(res.data.user))
        .catch(() => {
          localStorage.removeItem('jokko_token');
          localStorage.removeItem('jokko_user');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Connexion
  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { user, token } = res.data;
    localStorage.setItem('jokko_token', token);
    localStorage.setItem('jokko_user', JSON.stringify(user));
    setUser(user);
    toast.success(`Bienvenue ${user.name} ! 👋`);
    return user;
  };

  // Inscription
  const register = async (data) => {
    const res = await authAPI.register(data);
    const { user, token } = res.data;
    localStorage.setItem('jokko_token', token);
    localStorage.setItem('jokko_user', JSON.stringify(user));
    setUser(user);
    toast.success('Compte créé avec succès ! 🎉');
    return user;
  };

  // Déconnexion
  const logout = () => {
    localStorage.removeItem('jokko_token');
    localStorage.removeItem('jokko_user');
    setUser(null);
    toast.success('À bientôt !');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook pratique
export function useAuth() {
  return useContext(AuthContext);
}
