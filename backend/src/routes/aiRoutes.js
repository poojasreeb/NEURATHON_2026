const express = require('express');
const router = express.Router();
const { detectFraud } = require('../controllers/aiController');

router.post('/detect', detectFraud);

module.exports = router;
