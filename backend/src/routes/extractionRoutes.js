const express = require('express');
const { extractDocument } = require('../controllers/extractionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:documentId', protect, extractDocument);

module.exports = router;
