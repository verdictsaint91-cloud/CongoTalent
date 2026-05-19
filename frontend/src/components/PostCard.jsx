import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isOffre = post.type === 'offre';
  const [likes, setLikes] = useState(0);
  const [commentaires, setCommentaires] = useState([]);
  const [showCommentaires, setShowCommentaires] = useState(false);
  const [newCommentaire, setNewCommentaire] = useState('');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    chargerInteractions();
  }, []);

  const chargerInteractions = async () => {
    try {
      const [likesRes, commRes] = await Promise.all([
        api.getLikes(post._id),
        api.getCommentaires(post._id)
      ]);
      setLikes(likesRes.data.count);
      setCommentaires(commRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async () => {
    if (!user) return navigate('/login');
    try {
      const res = await api.toggleLike(post._id);
      setLiked(res.data.like);
      setLikes(prev => res.data.like ? prev + 1 : prev - 1);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommenter = async () => {
    if (!user) return navigate('/login');
    if (!newCommentaire.trim()) return;
    try {
      const res = await api.commenter(post._id, { contenu: newCommentaire });
      setCommentaires([res.data.commentaire, ...commentaires]);
      setNewCommentaire('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition">

      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${post.userId?._id}`}>
            <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800 cursor-pointer">
              {post.userId?.nom?.charAt(0) || 'U'}
            </div>
          </Link>
          <div>
            <p className="font-semibold text-gray-800">
              {post.userId?.nom} {post.userId?.prenom}
            </p>
            <p className="text-gray-400 text-sm">{post.localisation}</p>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          isOffre ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {isOffre ? '💼 Offre' : '🙋 Demande'}
        </span>
      </div>

      {/* Contenu */}
      <h3 className="text-lg font-bold text-gray-800 mb-2">{post.titre}</h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-3">{post.description}</p>

      {/* Infos */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.secteur && (
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">{post.secteur}</span>
        )}
        {post.typeContrat && (
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">{post.typeContrat}</span>
        )}
        {post.salaire?.min && (
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
            {post.salaire.min} - {post.salaire.max} {post.salaire.devise}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 py-3 border-t border-b border-gray-100 mb-3">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 text-sm font-semibold transition ${
            liked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
          }`}
        >
          {liked ? '❤️' : '🤍'} {likes}
        </button>

        <button
          onClick={() => setShowCommentaires(!showCommentaires)}
          className="flex items-center gap-1 text-sm font-semibold text-gray-400 hover:text-blue-400 transition"
        >
          💬 {commentaires.length}
        </button>

        <Link
          to={`/post/${post._id}`}
          className="ml-auto bg-green-700 text-white px-4 py-1 rounded-full text-sm font-semibold hover:bg-green-600 transition"
        >
          Voir plus
        </Link>
      </div>

      {/* Section commentaires */}
      {showCommentaires && (
        <div className="mt-3">
          {/* Input commentaire */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newCommentaire}
              onChange={(e) => setNewCommentaire(e.target.value)}
              placeholder="Écrire un commentaire..."
              className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-green-400"
            />
            <button
              onClick={handleCommenter}
              className="bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600"
            >
              Envoyer
            </button>
          </div>

          {/* Liste commentaires */}
          <div className="flex flex-col gap-2">
            {commentaires.map((comm) => (
              <div key={comm._id} className="flex gap-2 items-start">
                <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center text-sm font-bold text-green-800">
                  {comm.userId?.nom?.charAt(0)}
                </div>
                <div className="bg-gray-50 rounded-xl px-3 py-2 flex-1">
                  <p className="text-xs font-semibold text-gray-700">
                    {comm.userId?.nom} {comm.userId?.prenom}
                  </p>
                  <p className="text-sm text-gray-600">{comm.contenu}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;