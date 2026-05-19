const express = require('express');
const router = express.Router();
const { creerPost, getTousPosts, getPost, modifierPost, supprimerPost } = require('../controllers/post.controller');
const auth = require('../middlewares/auth.middleware');

// Obtenir tous les posts (fil d'actualité)
router.get('/', getTousPosts);

// Obtenir un post par ID
router.get('/:id', getPost);

// Créer un post
router.post('/', auth, creerPost);

// Modifier un post
router.put('/:id', auth, modifierPost);

// Supprimer un post
router.delete('/:id', auth, supprimerPost);

module.exports = router;