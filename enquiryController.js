const Enquiry = require('../models/Enquiry');

// @desc    Create a new enquiry
// @route   POST /api/enquiries
// @access  Public
const createEnquiry = async (req, res) => {
    try {
        const { name, contact, type, message } = req.body;

        if (!name || !contact || !message) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const enquiry = await Enquiry.create({
            name,
            contact,
            type,
            message
        });

        res.status(201).json({
            success: true,
            data: enquiry
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private/Admin (Public for now for testing)
const getEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json({ success: true, count: enquiries.length, data: enquiries });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createEnquiry,
    getEnquiries
};
