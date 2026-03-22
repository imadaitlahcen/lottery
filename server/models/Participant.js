const mongoose = require('mongoose');

/**
 * Mongoose schema for the Contest Participant.
 * Includes basic validation and unique constraints for email and phone.
 */
const participantSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Le prénom est obligatoire.'],
    trim: true,
    minlength: [2, 'Le prénom doit contenir au moins 2 caractères.'],
    maxlength: [50, 'Le prénom ne peut pas dépasser 50 caractères.']
  },
  lastName: {
    type: String,
    required: [true, 'Le nom est obligatoire.'],
    trim: true,
    minlength: [2, 'Le nom doit contenir au moins 2 caractères.'],
    maxlength: [50, 'Le nom ne peut pas dépasser 50 caractères.']
  },
  email: {
    type: String,
    required: [true, "L'adresse e-mail est obligatoire."],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir une adresse e-mail valide.'],
    index: true
  },
  phone: {
    type: String,
    required: [true, 'Le numéro de téléphone est obligatoire.'],
    unique: true,
    trim: true,
    match: [/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, 'Veuillez fournir un numéro de téléphone français valide.'],
    index: true
  },
  ipAddress: {
    type: String,
    required: false
  },
  userAgent: {
    type: String,
    required: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Participant', participantSchema);
