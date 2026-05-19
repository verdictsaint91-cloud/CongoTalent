import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const PostDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    chargerPost();
  }, [id]);

  const chargerPost = async () => {
    try {
      const res = await api.getPost(id);
      setPost(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setChargement(false);
    }
  };

  const handleSupprimer = async () => {
    if (window.confirm('Supprimer cette annonce ?')) {
      try {
        await api.supprimerPost(id);
        navigate('/');
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (chargement) return <div className="text-center py-20 text-gray-500">Chargement...</div>;
  if (!post) return <div className="text-center py-20 text-gray-500">Annonce non trouvée</div>;

  const isOffre = post.type === 'offre';
  const isProprietaire = user?.id === post.userId?._id;

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="text-green-700 font-semibold mb-6 hover:underline"
        >
          ← Retour
        </button>

        <div className="bg-white rounded-2xl shadow-md p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isOffre ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
            }`}>
              {isOffre ? '💼 Offre d\'emploi' : '🙋 Demande d\'emploi'}
            </span>
            <span className="text-gray-400 text-sm">
              {new Date(post.createdAt).toLocaleDateString('fr-FR')}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">{post.titre}</h1>

          {/* Auteur */}
          <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800 text-lg">
              {post.userId?.nom?.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-gray-800">
                {post.userId?.nom} {post.userId?.prenom}
              </p>
              <p className="text-gray-400 text-sm">{post.localisation}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="font-bold text-gray-700 mb-2">Description</h2>
            <p className="text-gray-600 leading-relaxed">{post.description}</p>
          </div>

          {/* Détails */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {post.secteur && (
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-gray-400 text-xs mb-1">Secteur</p>
                <p className="font-semibold text-gray-700">{post.secteur}</p>
              </div>
            )}
            {post.typeContrat && (
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-gray-400 text-xs mb-1">Type de contrat</p>
                <p className="font-semibold text-gray-700">{post.typeContrat}</p>
              </div>
            )}
            {post.salaire?.min && (
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-gray-400 text-xs mb-1">Salaire</p>
                <p className="font-semibold text-gray-700">
                  {post.salaire.min} - {post.salaire.max} {post.salaire.devise}
                </p>
              </div>
            )}
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="text-gray-400 text-xs mb-1">Vues</p>
              <p className="font-semibold text-gray-700">👁 {post.vues}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            {!isProprietaire && (
              <button
                onClick={() => user ? null : navigate('/login')}
                className="flex-1 bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
              >
                📩 Contacter
              </button>
            )}
            {isProprietaire && (
              <button
                onClick={handleSupprimer}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-400 transition"
              >
                🗑 Supprimer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;