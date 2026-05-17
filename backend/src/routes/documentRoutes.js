const express = require('express');
const { uploadDocument, getDocuments, getDocumentById, getDocumentFile } = require('../controllers/documentController');
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/upload', protect, upload.single('file'), uploadDocument);
router.get('/', protect, getDocuments);
router.get('/:id/file', protect, getDocumentFile);
router.get('/:id', protect, getDocumentById);

module.exports = router;
