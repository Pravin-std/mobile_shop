const mongoose = require('mongoose');

const brandSchema = mongoose.Schema({
    name: { type: String, required: true, unique: true },
    logo: { type: String }, // URL to brand logo
    description: { type: String }
}, {
    timestamps: true
});

const Brand = mongoose.model('Brand', brandSchema);
module.exports = Brand;
