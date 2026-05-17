const OperationalRecord = require('../models/OperationalRecord');

const validateRecord = async (fields, recordId) => {
  const issues = [];

  const required = [
    'date',
    'shift',
    'employeeNumber',
    'operationCode',
    'machineNumber',
    'workOrderNumber',
    'quantityProduced',
    'timeTaken'
  ];

  required.forEach((field) => {
    if (!fields[field] || !fields[field].value) {
      issues.push({ field, message: 'Field is required', severity: 'error' });
    }
  });

  if (fields.shift?.value && !['A', 'B', 'C'].includes(fields.shift.value.toUpperCase())) {
    issues.push({ field: 'shift', message: 'Shift must be A, B, or C', severity: 'error' });
  }

  if (fields.machineNumber?.value && !/^MACH-\d{3}$/i.test(fields.machineNumber.value)) {
    issues.push({ field: 'machineNumber', message: 'Invalid machine code format', severity: 'error' });
  }

  if (fields.quantityProduced?.value) {
    const qty = Number(String(fields.quantityProduced.value).replace(/,/g, ''));
    if (Number.isNaN(qty) || qty < 0) {
      issues.push({ field: 'quantityProduced', message: 'Quantity cannot be negative', severity: 'error' });
    }
    if (!Number.isNaN(qty) && qty > 10000) {
      issues.push({ field: 'quantityProduced', message: 'Quantity unusually high', severity: 'warning' });
    }
  }

  if (fields.date?.value && Number.isNaN(Date.parse(fields.date.value))) {
    issues.push({ field: 'date', message: 'Invalid date format', severity: 'error' });
  }

  if (fields.workOrderNumber?.value) {
    const existing = await OperationalRecord.findOne({ workOrderNumber: fields.workOrderNumber.value });
    if (existing && String(existing._id) !== String(recordId)) {
      issues.push({ field: 'workOrderNumber', message: 'Duplicate work order number', severity: 'error' });
    }
  }

  return issues;
};

const getValidationStatus = (issues) => {
  if (issues.some((issue) => issue.severity === 'error')) return 'error';
  if (issues.some((issue) => issue.severity === 'warning')) return 'warning';
  return 'clean';
};

module.exports = { validateRecord, getValidationStatus };
