const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['offre', 'demande'], required: true },
  titre: { type: String, required: true },
  description: { type: String, required: true },
  secteur: { type: String },
  localisation: { type: String },
  typeContrat: { type: String, enum: ['temps plein', 'temps partiel', 'freelance'] },
  niveauExperience: { type: String, enum: ['débutant', 'intermédiaire', 'senior'] },
  salaire: {
    min: { type: Number },
    max: { type: Number },
    devise: { type: String, default: 'FCFA' }
  },
  statut: { type: String, enum: ['active', 'fermée', 'en attente'], default: 'active' },
  vues: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);