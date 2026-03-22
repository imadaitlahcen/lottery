const express = require('express');
const router = express.Router();
const participantController = require('../controllers/participantController');

/**
 * Route definition for Participant collection.
 * Includes POST endpoint for form submission.
 */
router.post('/', participantController.createParticipant);

module.exports = router;
