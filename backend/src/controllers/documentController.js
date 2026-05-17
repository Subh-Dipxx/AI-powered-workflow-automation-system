const path = require('path');
const Document = require('../models/Document');
const OperationalRecord = require('../models/OperationalRecord');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination } = require('../utils/pagination');
const { logAction } = require('../services/auditService');

const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('File is required');
  }

  const document = await Document.create({
    fileName: req.file.originalname,
    filePath: req.file.path,
    mimeType: req.file.mimetype,
    uploadedBy: req.user._id,
    status: 'uploaded'
  });

  await logAction({
    action: 'document.upload',
    actor: req.user._id,
    targetType: 'Document',
    targetId: document._id,
    metadata: { fileName: document.fileName }
  });

  res.status(201).json(document);
});

const getDocuments = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [items, total] = await Promise.all([
    Document.find().populate('uploadedBy', 'name email role').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Document.countDocuments()
  ]);

  res.json({ items, total, page, limit });
});

const getDocumentById = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id).populate('uploadedBy', 'name email role');
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  const record = await OperationalRecord.findOne({ document: document._id });
  res.json({ document, record });
});

const getDocumentFile = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }
  res.sendFile(path.resolve(document.filePath));
});

module.exports = { uploadDocument, getDocuments, getDocumentById, getDocumentFile };
