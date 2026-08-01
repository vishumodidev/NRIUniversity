const express = require('express')

const router = express.Router();
const { dashboard } = require('../controller/dashboard.controller');
const { protect } = require('../middleware/auth.middleware');

router.get("/", protect, dashboard);

module.exports = router;