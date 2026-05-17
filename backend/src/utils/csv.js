const { Parser } = require('json2csv');

const toCsv = (records) => {
  const fields = [
    'date',
    'shift',
    'employeeNumber',
    'operationCode',
    'machineNumber',
    'workOrderNumber',
    'quantityProduced',
    'timeTaken'
  ];
  const parser = new Parser({ fields });
  return parser.parse(records);
};

module.exports = { toCsv };
