const Post = require('../models/Post');

// Créer un post (offre ou demande)
exports.creerPost = async (req, res) => {
  try {
    const { type, titre, description, secteur, localisation, typeContrat, niveauExperience, salaire } = req.body;

    const post = new Post({
      userId: req.user.id,
      type,
      titre,
      description,
      secteur,
      localisation,
      typeContrat,
      niveauExperience,
      salaire
    });

    await post.save();
    res.status(201).json({ message: '✅ Post créé avec succès', post });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir tous les posts (fil d'actualité)
exports.getTousPosts = async (req, res) => {
  try {
    const { type, secteur, localisation } = req.query;
    let filtre = { statut: 'active' };

    if (type) filtre.type = type;
    if (secteur) filtre.secteur = secteur;
    if (localisation) filtre.localisation = localisation;

    const posts = await Post.find(filtre)
      .populate('userId', 'nom prenom photo')
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir un post par ID
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('userId', 'nom prenom photo');

    if (!post) return res.status(404).json({ message: 'Post non trouvé' });

    // Incrémenter les vues
    post.vues += 1;
    await post.save();

    res.status(200).json(post);

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Modifier un post
exports.modifierPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post non trouvé' });

    if (post.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    const postMisAJour = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({ message: '✅ Post mis à jour', post: postMisAJour });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Supprimer un post
exports.supprimerPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post non trouvé' });

    if (post.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: '✅ Post supprimé' });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};