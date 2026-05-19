const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  type: { type: String, enum: ['like', 'commentaire', 'partage'], required: true },
  contenu: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Interaction', interactionSchema);