const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Import controllers
const getHomepageController = require('../controllers/homepage/get');

// Homepage route
router.get('/', authenticateToken, getHomepageController);

module.exports = router;