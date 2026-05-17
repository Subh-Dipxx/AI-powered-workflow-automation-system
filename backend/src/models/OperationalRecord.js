const mongoose = require('mongoose');

const validationIssueSchema = new mongoose.Schema(
  {
    field: { type: String, required: true },
    message: { type: String, required: true },
    severity: { type: String, enum: ['warning', 'error'], required: true }
  },
  { _id: false }
);

const operationalRecordSchema = new mongoose.Schema(
  {
    document: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
    date: { type: String, default: '' },
    shift: { type: String, default: '' },
    employeeNumber: { type: String, default: '' },
    operationCode: { type: String, default: '' },
    machineNumber: { type: String, default: '' },
    workOrderNumber: { type: String, default: '' },
    quantityProduced: { type: Number, default: 0 },
    timeTaken: { type: Number, default: 0 },
    validationStatus: { type: String, enum: ['clean', 'warning', 'error'], default: 'clean' },
    validationIssues: [validationIssueSchema],
    reviewed: { type: Boolean, default: false },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('OperationalRecord', operationalRecordSchema);
