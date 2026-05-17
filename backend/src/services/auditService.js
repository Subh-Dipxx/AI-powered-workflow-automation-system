const AuditLog = require('../models/AuditLog');

const logAction = async ({ action, actor, targetType, targetId, metadata }) => {
  return AuditLog.create({ action, actor, targetType, targetId, metadata });
};

module.exports = { logAction };
