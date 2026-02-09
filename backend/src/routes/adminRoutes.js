const express = require('express');
const router = express.Router();
const { getAdminStats, getPendingCompanies, updateCompanyVerification, getReports } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

router.get('/stats', authenticate, authorize('ADMIN'), getAdminStats);
router.get('/companies/pending', authenticate, authorize('ADMIN'), getPendingCompanies);
router.get('/reports', authenticate, authorize('ADMIN'), getReports);
router.patch('/companies/:companyId/status', authenticate, authorize('ADMIN'), updateCompanyVerification);

module.exports = router;
