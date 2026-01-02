const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, required: true }, // e.g., Samsung, Apple
    category: { type: String, required: true }, // e.g., Battery, Screen
    description: { type: String },
    variants: [
        {
            quality: { type: String, enum: ['Original', '1st Quality', '2nd Quality'], required: true },
            price: { type: Number, required: true },
            warranty: { type: String, default: 'No Warranty' },
            stock: { type: Number, default: 0 }
        }
    ],
    isFeatured: { type: Boolean, default: false }
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
