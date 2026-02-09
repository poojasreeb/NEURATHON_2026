const express = require('express');
const router = express.Router();
const { getJobApplicants, updateApplicationStatus, getEmployerStats } = require('../controllers/employerController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

router.get('/stats', authenticate, authorize('EMPLOYER'), getEmployerStats);
router.get('/jobs/:jobId/applicants', authenticate, authorize('EMPLOYER'), getJobApplicants);
router.patch('/applications/:applicationId/status', authenticate, authorize('EMPLOYER'), updateApplicationStatus);

module.exports = router;
