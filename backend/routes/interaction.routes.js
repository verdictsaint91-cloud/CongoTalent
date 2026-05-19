const express = require('express');
const router = express.Router();
const { toggleLike, commenter, getLikes, getCommentaires, supprimerCommentaire } = require('../controllers/interaction.controller');
const auth = require('../middlewares/auth.middleware');

// Likes
router.post('/like/:postId', auth, toggleLike);
router.get('/likes/:postId', getLikes);

// Commentaires
router.post('/commentaire/:postId', auth, commenter);
router.get('/commentaires/:postId', getCommentaires);
router.delete('/commentaire/:id', auth, supprimerCommentaire);

module.exports = router;