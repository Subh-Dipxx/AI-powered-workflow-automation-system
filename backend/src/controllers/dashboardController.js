const Document = require('../models/Document');
const OperationalRecord = require('../models/OperationalRecord');
const ValidationIssue = require('../models/ValidationIssue');
const asyncHandler = require('../utils/asyncHandler');

const getStats = asyncHandler(async (req, res) => {
  const [totalUploads, totalProcessed, totalIssues, totalQuantity] = await Promise.all([
    Document.countDocuments(),
    Document.countDocuments({ status: { $in: ['extracted', 'reviewed'] } }),
    ValidationIssue.countDocuments(),
    OperationalRecord.aggregate([{ $group: { _id: null, total: { $sum: '$quantityProduced' } } }])
  ]);

  const shiftSummary = await OperationalRecord.aggregate([
    { $group: { _id: '$shift', total: { $sum: '$quantityProduced' } } },
    { $project: { shift: '$_id', total: 1, _id: 0 } }
  ]);

  const machineSummary = await OperationalRecord.aggregate([
    { $group: { _id: '$machineNumber', total: { $sum: '$quantityProduced' } } },
    { $project: { machine: '$_id', total: 1, _id: 0 } },
    { $sort: { total: -1 } },
    { $limit: 8 }
  ]);

  const dailyUploads = await Document.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        total: { $sum: 1 }
      }
    },
    { $project: { date: '$_id', total: 1, _id: 0 } },
    { $sort: { date: 1 } }
  ]);

  res.json({
    totals: {
      totalUploads,
      totalProcessed,
      validationFailures: totalIssues,
      totalQuantity: totalQuantity[0]?.total || 0
    },
    shiftSummary,
    machineSummary,
    dailyUploads
  });
});

module.exports = { getStats };
