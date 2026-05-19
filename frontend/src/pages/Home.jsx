import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import * as api from '../services/api';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [filtre, setFiltre] = useState('tous');
  const [chargement, setChargement] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({
    type: 'offre',
    titre: '',
    description: '',
    secteur: '',
    localisation: '',
    typeContrat: 'temps plein',
    salaire: { min: '', max: '', devise: 'FCFA' }
  });

  useEffect(() => {
    chargerPosts();
  }, [filtre]);

  const chargerPosts = async () => {
    setChargement(true);
    try {
      const params = filtre !== 'tous' ? { type: filtre } : {};
      const res = await api.getTousPosts(params);
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setChargement(false);
    }
  };

  const handlePublier = async () => {
    if (!user) return navigate('/login');
    try {
      await api.creerPost(newPost);
      setShowModal(false);
      chargerPosts();
      setNewPost({
        type: 'offre',
        titre: '',
        description: '',
        secteur: '',
        localisation: '',
        typeContrat: 'temps plein',
        salaire: { min: '', max: '', devise: 'FCFA' }
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero */}
      <div className="bg-green-700 text-white py-10 px-4 text-center">
        <h1 className="text-3xl font-bold mb-2">
          Trouvez votre opportunité au Congo 🇨🇬
        </h1>
        <p className="text-green-200 mb-6">
          Offres et demandes d'emploi à Pointe-Noire, Brazzaville et partout au Congo
        </p>
        <button
          onClick={() => user ? setShowModal(true) : navigate('/login')}
          className="bg-yellow-400 text-green-900 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 transition"
        >
          + Publier une annonce
        </button>
      </div>

      {/* Filtres */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex gap-3 mb-6">
          {['tous', 'offre', 'demande'].map((f) => (
            <button
              key={f}
              onClick={() => setFiltre(f)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                filtre === f
                  ? 'bg-green-700 text-white'
                  : 'bg-white text-gray-600 hover:bg-green-50'
              }`}
            >
              {f === 'tous' ? '📋 Tous' : f === 'offre' ? '💼 Offres' : '🙋 Demandes'}
            </button>
          ))}
        </div>

        {/* Liste posts */}
        {chargement ? (
          <div className="text-center py-10 text-gray-500">Chargement...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            Aucune annonce pour l'instant. Soyez le premier à publier ! 🚀
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>

      {/* Modal publier */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-screen overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Publier une annonce</h2>

            <div className="flex flex-col gap-4">
              {/* Type */}
              <div className="flex gap-3">
                <button
                  onClick={() => setNewPost({ ...newPost, type: 'offre' })}
                  className={`flex-1 py-2 rounded-lg font-semibold ${
                    newPost.type === 'offre'
                      ? 'bg-green-700 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  💼 Offre d'emploi
                </button>
                <button
                  onClick={() => setNewPost({ ...newPost, type: 'demande' })}
                  className={`flex-1 py-2 rounded-lg font-semibold ${
                    newPost.type === 'demande'
                      ? 'bg-yellow-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  🙋 Demande d'emploi
                </button>
              </div>

              <input
                type="text"
                placeholder="Titre du poste"
                value={newPost.titre}
                onChange={(e) => setNewPost({ ...newPost, titre: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
              />

              <textarea
                placeholder="Description..."
                rows={4}
                value={newPost.description}
                onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
              />

              <input
                type="text"
                placeholder="Secteur (ex: Technologie, Santé...)"
                value={newPost.secteur}
                onChange={(e) => setNewPost({ ...newPost, secteur: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
              />

              <select
                value={newPost.localisation}
                onChange={(e) => setNewPost({ ...newPost, localisation: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
              >
                <option value="">Choisir une ville</option>
                <option value="Pointe-Noire">Pointe-Noire</option>
                <option value="Brazzaville">Brazzaville</option>
                <option value="Dolisie">Dolisie</option>
                <option value="Nkayi">Nkayi</option>
                <option value="Ouesso">Ouesso</option>
              </select>

              <select
                value={newPost.typeContrat}
                onChange={(e) => setNewPost({ ...newPost, typeContrat: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
              >
                <option value="temps plein">Temps plein</option>
                <option value="temps partiel">Temps partiel</option>
                <option value="freelance">Freelance</option>
              </select>

              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Salaire min"
                  value={newPost.salaire.min}
                  onChange={(e) => setNewPost({ ...newPost, salaire: { ...newPost.salaire, min: e.target.value } })}
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
                />
                <input
                  type="number"
                  placeholder="Salaire max"
                  value={newPost.salaire.max}
                  onChange={(e) => setNewPost({ ...newPost, salaire: { ...newPost.salaire, max: e.target.value } })}
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-lg border border-gray-300 text-gray-600 font-semibold hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handlePublier}
                  className="flex-1 py-3 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-600"
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;