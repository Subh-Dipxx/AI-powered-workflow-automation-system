const Document = require('../models/Document');
const OperationalRecord = require('../models/OperationalRecord');
const ValidationIssue = require('../models/ValidationIssue');
const asyncHandler = require('../utils/asyncHandler');
const { extractText } = require('../services/ocrService');
const { extractFields } = require('../services/aiExtractionService');
const { validateRecord, getValidationStatus } = require('../services/validationService');
const { logAction } = require('../services/auditService');

const mapFieldsToRecord = (record, fields) => {
  record.date = fields.date.value;
  record.shift = fields.shift.value;
  record.employeeNumber = fields.employeeNumber.value;
  record.operationCode = fields.operationCode.value;
  record.machineNumber = fields.machineNumber.value;
  record.workOrderNumber = fields.workOrderNumber.value;
  record.quantityProduced = Number(String(fields.quantityProduced.value || 0).replace(/,/g, '')) || 0;
  record.timeTaken = Number(String(fields.timeTaken.value || 0).replace(/,/g, '')) || 0;
};

const extractDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.documentId);
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  document.status = 'processing';
  await document.save();

  const { text, meta } = await extractText(document.filePath, document.mimeType);
  const extractedFields = await extractFields(text);

  let record = await OperationalRecord.findOne({ document: document._id });
  const issues = await validateRecord(extractedFields, record?._id);
  const validationStatus = getValidationStatus(issues);

  document.ocrText = text;
  document.extractedFields = extractedFields;
  document.validationStatus = validationStatus;
  document.status = 'extracted';
  await document.save();

  if (!record) {
    record = new OperationalRecord({ document: document._id });
  }
  mapFieldsToRecord(record, extractedFields);
  record.validationIssues = issues;
  record.validationStatus = validationStatus;
  record.reviewed = false;
  await record.save();

  await ValidationIssue.deleteMany({ document: document._id });
  if (issues.length) {
    await ValidationIssue.insertMany(
      issues.map((issue) => ({
        ...issue,
        document: document._id,
        record: record._id
      }))
    );
  }

  await logAction({
    action: 'document.extract',
    actor: req.user._id,
    targetType: 'Document',
    targetId: document._id,
    metadata: { engine: meta.engine }
  });

  res.json({ document, record, issues, ocrMeta: meta });
});

module.exports = { extractDocument };
