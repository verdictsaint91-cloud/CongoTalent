const express = require('express');
const router = express.Router();
const { envoyerMessage, getMessages, getConversations } = require('../controllers/message.controller');
const auth = require('../middlewares/auth.middleware');

// Obtenir toutes les conversations
router.get('/conversations', auth, getConversations);

// Obtenir les messages d'une conversation
router.get('/:conversationId', auth, getMessages);

// Envoyer un message
router.post('/', auth, envoyerMessage);

module.exports = router;