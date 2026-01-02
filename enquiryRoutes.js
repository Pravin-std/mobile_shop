const express = require('express');
const router = express.Router();
const { createEnquiry, getEnquiries } = require('../controllers/enquiryController');

router.route('/')
    .post(createEnquiry)
    .get(getEnquiries);

module.exports = router;
