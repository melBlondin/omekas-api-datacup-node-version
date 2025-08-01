const express = require('express');
const { getItem } = require('../controllers/items.controller');
const router = express.Router();

router.get('/items', getItem);


module.exports = router;