const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

router.post('/shelf-scan', aiController.analyzeShelf);

module.exports = router;
