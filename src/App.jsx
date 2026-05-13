// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

import Navbar        from './components/Navbar';
import PrivateRoute  from './components/PrivateRoute';

import Home          from './pages/Home';
import Artisans      from './pages/Artisans';
import ArtisanDetail from './pages/ArtisanDetail';
import Login         from './pages/Login';
import Register      from './pages/Register';
import MonProfil     from './pages/MonProfil';
import Dashboard     from './pages/Dashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />

        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/artisans"   element={<Artisans />} />
          <Route path="/artisans/:id" element={<ArtisanDetail />} />
          <Route path="/login"      element={<Login />} />
          <Route path="/register"   element={<Register />} />

          {/* Routes protégées */}
          <Route path="/mon-profil" element={
            <PrivateRoute role="artisan"><MonProfil /></PrivateRoute>
          }/>
          <Route path="/dashboard" element={
            <PrivateRoute role="admin"><Dashboard /></PrivateRoute>
          }/>

          {/* 404 */}
          <Route path="*" element={
            <div className="text-center py-32">
              <p className="text-6xl mb-4">🔍</p>
              <h2 className="text-2xl font-bold mb-2">Page introuvable</h2>
              <a href="/" className="text-green-primary underline">Retour à l'accueil</a>
            </div>
          }/>
        </Routes>

        {/* Toast notifications */}
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#1B5E3B',
            color: '#fff',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: '600',
            borderRadius: '12px',
            padding: '12px 18px',
          },
          success: { iconTheme: { primary: '#D4A847', secondary: '#1B5E3B' } },
          error:   { style: { background: '#DC2626' } },
        }}/>
      </BrowserRouter>
    </AuthProvider>
  );
}
