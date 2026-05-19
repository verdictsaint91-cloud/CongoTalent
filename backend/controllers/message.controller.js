const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

// Envoyer un message
exports.envoyerMessage = async (req, res) => {
  try {
    const { receiverId, contenu } = req.body;

    // Chercher si une conversation existe déjà
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user.id, receiverId] }
    });

    // Sinon créer une nouvelle conversation
    if (!conversation) {
      conversation = new Conversation({
        participants: [req.user.id, receiverId],
        dernierMessage: contenu
      });
      await conversation.save();
    } else {
      conversation.dernierMessage = contenu;
      await conversation.save();
    }

    // Créer le message
    const message = new Message({
      conversationId: conversation._id,
      senderId: req.user.id,
      contenu
    });

    await message.save();
    res.status(201).json({ message: '✅ Message envoyé', data: message });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir les messages d'une conversation
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .populate('senderId', 'nom prenom photo')
      .sort({ createdAt: 1 });

    res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir toutes les conversations d'un utilisateur
exports.getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: { $in: [req.user.id] }
    }).populate('participants', 'nom prenom photo')
      .sort({ updatedAt: -1 });

    res.status(200).json(conversations);

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};