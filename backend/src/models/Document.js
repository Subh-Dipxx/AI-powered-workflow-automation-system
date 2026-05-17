const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema(
  {
    value: { type: String, default: '' },
    confidence: { type: Number, default: 0 }
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    mimeType: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    uploadDate: { type: Date, default: Date.now },
    ocrText: { type: String, default: '' },
    extractedFields: {
      date: fieldSchema,
      shift: fieldSchema,
      employeeNumber: fieldSchema,
      operationCode: fieldSchema,
      machineNumber: fieldSchema,
      workOrderNumber: fieldSchema,
      quantityProduced: fieldSchema,
      timeTaken: fieldSchema
    },
    validationStatus: { type: String, enum: ['clean', 'warning', 'error'], default: 'clean' },
    reviewed: { type: Boolean, default: false },
    status: { type: String, enum: ['uploaded', 'processing', 'extracted', 'reviewed'], default: 'uploaded' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Document', documentSchema);
