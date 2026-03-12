const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    productCode: {
        type: String,
        required: [true, 'Product code is required'],
        unique: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Electronics', 'Clothing', 'Food', 'Furniture', 'Other'],
        default: 'Other'
    },
    supplierName: {
        type: String,
        required: [true, 'Supplier name is required'],
        trim: true
    },
    quantityInStock: {
        type: Number,
        required: true,
        min: [0, 'Quantity in stock must be a non-negative number'],
        default: 0
    },
    reorderLevel: {
        type: Number,
        required: true,
        min: [1, 'Reorder level must be greater than 0'],
        default: 10
    },
    unitPrice: {
        type: Number,
        required: true,
        min: [0.01, 'Unit price must be a positive value']
    },
    manufactureDate: {
        type: Date,
        required: true
    },
    productType: {
        type: String,
        required: true,
        enum: ['Perishable', 'Non-Perishable'],
        default: 'Non-Perishable'
    },
    status: {
        type: String,
        required: true,
        enum: ['Available', 'Out of Stock'],
        default: 'Available'
    }
}, {
    timestamps: true
});

productSchema.pre('save', function(next) {
    if (this.quantityInStock === 0) {
        this.status = 'Out of Stock';
    } else if (this.quantityInStock > 0 && this.status === 'Out of Stock') {
        this.status = 'Available';
    }
    next();
});

module.exports = mongoose.model('Product', productSchema);
