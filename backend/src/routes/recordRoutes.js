const express = require('express');
const { reviewRecord, getRecords, searchRecords, exportRecords, getRecordById } = require('../controllers/recordController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getRecords);
router.get('/search', protect, searchRecords);
router.get('/export', protect, authorizeRoles('admin', 'reviewer'), exportRecords);
router.get('/:id', protect, getRecordById);
router.put('/:id/review', protect, authorizeRoles('admin', 'reviewer'), reviewRecord);

module.exports = router;
