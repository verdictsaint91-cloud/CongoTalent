const express = require('express');
const router = express.Router();
const { getProfil, modifierProfil, getTousLesUtilisateurs, supprimerUtilisateur } = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');

// Obtenir le profil d'un utilisateur
router.get('/:id', getProfil);

// Modifier son propre profil
router.put('/modifier', auth, modifierProfil);

// Admin — obtenir tous les utilisateurs
router.get('/', auth, getTousLesUtilisateurs);

// Admin — supprimer un utilisateur
router.delete('/:id', auth, supprimerUtilisateur);

module.exports = router;