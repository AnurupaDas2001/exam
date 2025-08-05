const express = require('express');
const customerController = require('../controller/customerController');

const router = express.Router();


router.get('/', customerController.homepage);
router.get('/product/:slug', customerController.productDetail);

module.exports = router;
