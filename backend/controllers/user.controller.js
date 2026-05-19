const User = require('../models/User');

// Obtenir le profil d'un utilisateur
exports.getProfil = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-motDePasse');
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Modifier le profil
exports.modifierProfil = async (req, res) => {
  try {
    const { nom, prenom, telephone, localisation, photo } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { nom, prenom, telephone, localisation, photo },
      { new: true }
    ).select('-motDePasse');
    res.status(200).json({ message: '✅ Profil mis à jour', user });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Obtenir tous les utilisateurs (admin)
exports.getTousLesUtilisateurs = async (req, res) => {
  try {
    const users = await User.find().select('-motDePasse');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Supprimer un utilisateur (admin)
exports.supprimerUtilisateur = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: '✅ Utilisateur supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};