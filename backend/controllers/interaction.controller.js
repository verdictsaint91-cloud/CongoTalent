const Interaction = require('../models/Interaction');
const Notification = require('../models/Notification');
const Post = require('../models/Post');

// Liker ou unliker un post
exports.toggleLike = async (req, res) => {
  try {
    const { postId } = req.params;

    // Vérifier si déjà liké
    const likeExiste = await Interaction.findOne({
      userId: req.user.id,
      postId,
      type: 'like'
    });

    if (likeExiste) {
      // Unliker
      await Interaction.findByIdAndDelete(likeExiste._id);
      return res.status(200).json({ message: '👎 Like retiré', like: false });
    }

    // Liker
    const like = new Interaction({
      userId: req.user.id,
      postId,
      type: 'like'
    });
    await like.save();

    // Notifier le propriétaire du post
    const post = await Post.findById(postId);
    if (post && post.userId.toString() !== req.user.id) {
      const notification = new Notification({
        userId: post.userId,
        titre: 'Nouveau like',
        message: 'Quelqu\'un a aimé votre annonce',
        type: 'offre',
        lien: `/post/${postId}`
      });
      await notification.save();
    }

    res.status(201).json({ message: '👍 Post liké', like: true });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Commenter un post
exports.commenter = async (req, res) => {
  try {
    const { postId } = req.params;
    const { contenu } = req.body;

    const commentaire = new Interaction({
      userId: req.user.id,
      postId,
      type: 'commentaire',
      contenu
    });

    await commentaire.save();

    // Populate pour retourner les infos user
    const commentairePopule = await Interaction.findById(commentaire._id)
      .populate('userId', 'nom prenom photo');

    // Notifier le propriétaire
    const post = await Post.findById(postId);
    if (post && post.userId.toString() !== req.user.id) {
      const notification = new Notification({
        userId: post.userId,
        titre: 'Nouveau commentaire',
        message: 'Quelqu\'un a commenté votre annonce',
        type: 'offre',
        lien: `/post/${postId}`
      });
      await notification.save();
    }

    res.status(201).json({ message: '💬 Commentaire ajouté', commentaire: commentairePopule });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir les likes d'un post
exports.getLikes = async (req, res) => {
  try {
    const likes = await Interaction.find({
      postId: req.params.postId,
      type: 'like'
    });
    res.status(200).json({ count: likes.length, likes });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir les commentaires d'un post
exports.getCommentaires = async (req, res) => {
  try {
    const commentaires = await Interaction.find({
      postId: req.params.postId,
      type: 'commentaire'
    }).populate('userId', 'nom prenom photo')
      .sort({ createdAt: -1 });

    res.status(200).json(commentaires);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Supprimer un commentaire
exports.supprimerCommentaire = async (req, res) => {
  try {
    const commentaire = await Interaction.findById(req.params.id);
    if (!commentaire) return res.status(404).json({ message: 'Commentaire non trouvé' });

    if (commentaire.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    await Interaction.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: '✅ Commentaire supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};