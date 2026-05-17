const AuditLog = require('../models/AuditLog');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination } = require('../utils/pagination');

const getAuditLogs = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [items, total] = await Promise.all([
    AuditLog.find().populate('actor', 'name email role').sort({ createdAt: -1 }).skip(skip).limit(limit),
    AuditLog.countDocuments()
  ]);
  res.json({ items, total, page, limit });
});

module.exports = { getAuditLogs };
