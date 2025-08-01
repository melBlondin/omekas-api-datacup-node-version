const express = require('express');
const router = express.Router();
const {getTemplate} = require('../controllers/templates.controller')

router.get('/templates', getTemplate);


module.exports = router;