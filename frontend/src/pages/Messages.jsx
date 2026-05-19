import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import * as api from '../services/api';

const Messages = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [conversationActive, setConversationActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chargement, setChargement] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!user) return navigate('/login');
    chargerConversations();
  }, []);

  useEffect(() => {
    if (conversationActive) {
      chargerMessages(conversationActive._id);
    }
  }, [conversationActive]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const chargerConversations = async () => {
    try {
      const res = await api.getConversations();
      setConversations(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setChargement(false);
    }
  };

  const chargerMessages = async (conversationId) => {
    try {
      const res = await api.getMessages(conversationId);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEnvoyer = async () => {
    if (!newMessage.trim() || !conversationActive) return;
    try {
      const autreParticipant = conversationActive.participants.find(
        p => p._id !== user.id
      );
      await api.envoyerMessage({
        receiverId: autreParticipant._id,
        contenu: newMessage
      });
      setNewMessage('');
      chargerMessages(conversationActive._id);
    } catch (err) {
      console.error(err);
    }
  };

  const getAutreParticipant = (conversation) => {
    return conversation.participants?.find(p => p._id !== user.id);
  };

  if (chargement) return <div className="text-center py-20 text-gray-500">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">💬 Messages</h1>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex" style={{ height: '70vh' }}>

          {/* Liste conversations */}
          <div className="w-1/3 border-r border-gray-100 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="text-center py-10 text-gray-400 text-sm px-4">
                Aucune conversation pour l'instant
              </div>
            ) : (
              conversations.map((conv) => {
                const autre = getAutreParticipant(conv);
                return (
                  <div
                    key={conv._id}
                    onClick={() => setConversationActive(conv)}
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition border-b border-gray-50 ${
                      conversationActive?._id === conv._id ? 'bg-green-50' : ''
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800">
                      {autre?.nom?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm">
                        {autre?.nom} {autre?.prenom}
                      </p>
                      <p className="text-gray-400 text-xs truncate">
                        {conv.dernierMessage}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Zone messages */}
          <div className="flex-1 flex flex-col">
            {!conversationActive ? (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                Sélectionnez une conversation
              </div>
            ) : (
              <>
                {/* Header conversation */}
                <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800">
                    {getAutreParticipant(conversationActive)?.nom?.charAt(0)}
                  </div>
                  <p className="font-semibold text-gray-800">
                    {getAutreParticipant(conversationActive)?.nom}{' '}
                    {getAutreParticipant(conversationActive)?.prenom}
                  </p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
                  {messages.map((msg) => {
                    const estMoi = msg.senderId?._id === user.id || msg.senderId === user.id;
                    return (
                      <div key={msg._id} className={`flex ${estMoi ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                          estMoi
                            ? 'bg-green-700 text-white rounded-br-none'
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}>
                          {msg.contenu}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input message */}
                <div className="px-4 py-3 border-t border-gray-100 flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleEnvoyer()}
                    placeholder="Écrire un message..."
                    className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-green-400"
                  />
                  <button
                    onClick={handleEnvoyer}
                    className="bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600"
                  >
                    ➤
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;