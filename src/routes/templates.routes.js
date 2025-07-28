const express = require('express');
const router = express.Router();
const controller = require('../controllers/templates.controller');

router.get('/templates', controller.getTemplate);

module.exports = router;
