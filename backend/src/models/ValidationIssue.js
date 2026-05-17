const mongoose = require('mongoose');

const validationIssueSchema = new mongoose.Schema(
  {
    document: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
    record: { type: mongoose.Schema.Types.ObjectId, ref: 'OperationalRecord' },
    field: { type: String, required: true },
    message: { type: String, required: true },
    severity: { type: String, enum: ['warning', 'error'], required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ValidationIssue', validationIssueSchema);
