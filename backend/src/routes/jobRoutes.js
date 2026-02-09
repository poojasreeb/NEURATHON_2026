const express = require('express');
const router = express.Router();
const { getAllJobs, postJob, applyToJob, getStudentApplications, getEmployerJobs, reportJob } = require('../controllers/jobController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

router.get('/', getAllJobs);
router.get('/applications', authenticate, authorize('STUDENT'), getStudentApplications);
router.get('/employer', authenticate, authorize('EMPLOYER'), getEmployerJobs);
router.post('/post', authenticate, authorize('EMPLOYER'), postJob);
router.post('/apply', authenticate, authorize('STUDENT'), applyToJob);
router.post('/report', authenticate, reportJob);

module.exports = router;
