const express = require('express');
const router = express.Router();
const { getTemplate } = require('../controllers/templates.controller');

router.get('/template', getTemplate);

module.exports = router;
