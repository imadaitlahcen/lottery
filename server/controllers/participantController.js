const Participant = require('../models/Participant');
const { z } = require('zod');

/**
 * Zod Schema for input validation.
 * Includes French validation messages.
 */
const participantSchema = z.object({
  firstName: z.string().min(2, 'Prénom trop court (min 2)').max(50),
  lastName: z.string().min(2, 'Nom trop court (min 2)').max(50),
  email: z.string().email('Format email invalide'),
  phone: z.string().regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, 'Format téléphone français invalide'),
  honeypot: z.string().max(0, 'Spam détecté'), // Honeypot must be empty
});

/**
 * @desc    Submit participation form
 * @route   POST /api/v1/participants
 * @access  Public
 */
exports.createParticipant = async (req, res) => {
  try {
    // 1. Validate input data using Zod
    const validatedData = participantSchema.safeParse(req.body);
    
    if (!validatedData.success) {
      return res.status(400).json({
        success: false,
        message: 'Erreur de validation',
        errors: validatedData.error.errors.map(err => ({
          field: err.path[0],
          message: err.message
        }))
      });
    }

    const { firstName, lastName, email, phone } = validatedData.data;

    // 2. Check for duplicate Email
    const existingEmail = await Participant.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'Cette adresse e-mail a déjà été utilisée pour participer.'
      });
    }

    // 3. Check for duplicate Phone
    const existingPhone = await Participant.findOne({ phone });
    if (existingPhone) {
      return res.status(409).json({
        success: false,
        message: 'Ce numéro de téléphone a déjà été utilisé pour participer.'
      });
    }

    // 4. Create and save new participant
    const participant = new Participant({
      firstName,
      lastName,
      email,
      phone,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    await participant.save();

    // 5. Success response
    res.status(201).json({
      success: true,
      message: 'Participation enregistrée avec succès !',
      data: {
        id: participant._id,
        firstName: participant.firstName
      }
    });

  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la participation:', error);
    
    res.status(500).json({
      success: false,
      message: 'Une erreur interne est survenue. Veuillez réessayer plus tard.'
    });
  }
};
