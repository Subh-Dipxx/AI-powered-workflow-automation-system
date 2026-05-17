const OperationalRecord = require('../models/OperationalRecord');
const Document = require('../models/Document');
const ValidationIssue = require('../models/ValidationIssue');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination } = require('../utils/pagination');
const { toCsv } = require('../utils/csv');
const { validateRecord, getValidationStatus } = require('../services/validationService');
const { logAction } = require('../services/auditService');

const mapBodyToFields = (body) => ({
  date: { value: body.date || '' },
  shift: { value: body.shift || '' },
  employeeNumber: { value: body.employeeNumber || '' },
  operationCode: { value: body.operationCode || '' },
  machineNumber: { value: body.machineNumber || '' },
  workOrderNumber: { value: body.workOrderNumber || '' },
  quantityProduced: { value: body.quantityProduced || '' },
  timeTaken: { value: body.timeTaken || '' }
});

const reviewRecord = asyncHandler(async (req, res) => {
  const record = await OperationalRecord.findById(req.params.id);
  if (!record) {
    res.status(404);
    throw new Error('Record not found');
  }

  const document = await Document.findById(record.document);
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  const fields = mapBodyToFields(req.body);
  const issues = await validateRecord(fields, record._id);
  const status = getValidationStatus(issues);

  record.date = fields.date.value;
  record.shift = fields.shift.value;
  record.employeeNumber = fields.employeeNumber.value;
  record.operationCode = fields.operationCode.value;
  record.machineNumber = fields.machineNumber.value;
  record.workOrderNumber = fields.workOrderNumber.value;
  record.quantityProduced = Number(String(fields.quantityProduced.value || 0).replace(/,/g, '')) || 0;
  record.timeTaken = Number(String(fields.timeTaken.value || 0).replace(/,/g, '')) || 0;
  record.validationIssues = issues;
  record.validationStatus = status;
  record.reviewed = true;
  record.reviewedBy = req.user._id;
  record.reviewedAt = new Date();
  await record.save();

  document.extractedFields = {
    date: { value: record.date, confidence: document.extractedFields.date?.confidence || 0.9 },
    shift: { value: record.shift, confidence: document.extractedFields.shift?.confidence || 0.9 },
    employeeNumber: { value: record.employeeNumber, confidence: document.extractedFields.employeeNumber?.confidence || 0.9 },
    operationCode: { value: record.operationCode, confidence: document.extractedFields.operationCode?.confidence || 0.9 },
    machineNumber: { value: record.machineNumber, confidence: document.extractedFields.machineNumber?.confidence || 0.9 },
    workOrderNumber: { value: record.workOrderNumber, confidence: document.extractedFields.workOrderNumber?.confidence || 0.9 },
    quantityProduced: { value: String(record.quantityProduced), confidence: document.extractedFields.quantityProduced?.confidence || 0.9 },
    timeTaken: { value: String(record.timeTaken), confidence: document.extractedFields.timeTaken?.confidence || 0.9 }
  };
  document.validationStatus = status;
  document.reviewed = true;
  document.status = 'reviewed';
  await document.save();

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
    action: 'record.review',
    actor: req.user._id,
    targetType: 'OperationalRecord',
    targetId: record._id
  });

  res.json({ record, issues });
});

const getRecords = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [items, total] = await Promise.all([
    OperationalRecord.find()
      .populate('document')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    OperationalRecord.countDocuments()
  ]);

  res.json({ items, total, page, limit });
});

const searchRecords = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const { workOrderNumber, machineNumber, employeeNumber, shift, startDate, endDate } = req.query;

  const query = {};
  if (workOrderNumber) query.workOrderNumber = new RegExp(workOrderNumber, 'i');
  if (machineNumber) query.machineNumber = new RegExp(machineNumber, 'i');
  if (employeeNumber) query.employeeNumber = new RegExp(employeeNumber, 'i');
  if (shift) query.shift = shift;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = startDate;
    if (endDate) query.date.$lte = endDate;
  }

  const [items, total] = await Promise.all([
    OperationalRecord.find(query)
      .populate('document')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    OperationalRecord.countDocuments(query)
  ]);

  res.json({ items, total, page, limit });
});

const exportRecords = asyncHandler(async (req, res) => {
  const records = await OperationalRecord.find().lean();
  const csv = toCsv(records);
  res.header('Content-Type', 'text/csv');
  res.attachment('records.csv');
  res.send(csv);
});

const getRecordById = asyncHandler(async (req, res) => {
  const record = await OperationalRecord.findById(req.params.id).populate('document');
  if (!record) {
    res.status(404);
    throw new Error('Record not found');
  }
  res.json({ record, document: record.document });
});

module.exports = { reviewRecord, getRecords, searchRecords, exportRecords, getRecordById };
