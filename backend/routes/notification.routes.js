const express = require('express');
const router = express.Router();
const { getNotifications, marquerCommeLue, marquerToutesCommeLues, supprimerNotification } = require('../controllers/notification.controller');
const auth = require('../middlewares/auth.middleware');

// Obtenir toutes les notifications
router.get('/', auth, getNotifications);

// Marquer toutes comme lues
router.put('/toutes', auth, marquerToutesCommeLues);

// Marquer une notification comme lue
router.put('/:id', auth, marquerCommeLue);

// Supprimer une notification
router.delete('/:id', auth, supprimerNotification);

module.exports = router;