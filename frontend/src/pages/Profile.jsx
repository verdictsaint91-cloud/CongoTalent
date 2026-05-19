import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const Profile = () => {
  const { id } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profil, setProfil] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  const isProprietaire = user?.id === id;

  useEffect(() => {
    chargerProfil();
  }, [id]);

  const chargerProfil = async () => {
    try {
      const res = await api.getProfil(id);
      setProfil(res.data);
      setFormData({
        nom: res.data.nom,
        prenom: res.data.prenom,
        telephone: res.data.telephone,
        localisation: res.data.localisation
      });
    } catch (err) {
      console.error(err);
    } finally {
      setChargement(false);
    }
  };

  const handleModifier = async () => {
    try {
      await api.modifierProfil(formData);
      setEditMode(false);
      chargerProfil();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (chargement) return <div className="text-center py-20 text-gray-500">Chargement...</div>;
  if (!profil) return <div className="text-center py-20 text-gray-500">Profil non trouvé</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Carte profil */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">

          {/* Avatar et infos */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-green-200 flex items-center justify-center text-3xl font-bold text-green-800">
              {profil.nom?.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {profil.nom} {profil.prenom}
              </h1>
              <p className="text-gray-500">📍 {profil.localisation || 'Non renseigné'}</p>
              <p className="text-gray-500">📞 {profil.telephone || 'Non renseigné'}</p>
            </div>
          </div>

          {/* Actions propriétaire */}
          {isProprietaire && (
            <div className="flex gap-3">
              <button
                onClick={() => setEditMode(!editMode)}
                className="flex-1 border border-green-700 text-green-700 py-2 rounded-xl font-semibold hover:bg-green-50 transition"
              >
                ✏️ Modifier le profil
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 border border-red-400 text-red-400 py-2 rounded-xl font-semibold hover:bg-red-50 transition"
              >
                🚪 Déconnexion
              </button>
            </div>
          )}
        </div>

        {/* Formulaire modification */}
        {editMode && isProprietaire && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Modifier mon profil</h2>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-gray-600 text-sm mb-1">Nom</label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-600 text-sm mb-1">Prénom</label>
                  <input
                    type="text"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Téléphone</label>
                <input
                  type="text"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Localisation</label>
                <select
                  value={formData.localisation}
                  onChange={(e) => setFormData({ ...formData, localisation: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                >
                  <option value="Pointe-Noire">Pointe-Noire</option>
                  <option value="Brazzaville">Brazzaville</option>
                  <option value="Dolisie">Dolisie</option>
                  <option value="Nkayi">Nkayi</option>
                  <option value="Ouesso">Ouesso</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setEditMode(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-xl font-semibold"
                >
                  Annuler
                </button>
                <button
                  onClick={handleModifier}
                  className="flex-1 bg-green-700 text-white py-2 rounded-xl font-semibold hover:bg-green-600"
                >
                  Sauvegarder
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Infos compte */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Informations du compte</h2>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-500">Email</span>
              <span className="font-semibold text-gray-700">{profil.email}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-500">Membre depuis</span>
              <span className="font-semibold text-gray-700">
                {new Date(profil.createdAt).toLocaleDateString('fr-FR')}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-500">Rôle</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                {profil.role === 'admin' ? '👑 Admin' : '👤 Utilisateur'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;